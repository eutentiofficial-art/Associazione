import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { env } from '$env/dynamic/private';
import { fail } from '@sveltejs/kit';

export const actions = {
  default: async ({ request }) => {
    const data = await request.formData();
    const nome = data.get('nome')?.toString().trim();
    const email = data.get('email')?.toString().trim();
    const telefono = data.get('telefono')?.toString().trim() || null;
    const categoria = data.get('categoria')?.toString();
    const descrizione = data.get('descrizione')?.toString().trim();
    const privacy = data.get('privacy');

    if (!nome || !email || !categoria || !descrizione || !privacy) {
      return fail(400, { error: 'Compila tutti i campi obbligatori.' });
    }

    const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);

    const { error: dbError } = await supabase.from('richieste').insert({
      nome, email, telefono, categoria, descrizione,
      stato: 'nuova',
      created_at: new Date().toISOString()
    });

    if (dbError) {
      console.error('Supabase error:', dbError);
      return fail(500, { error: 'Errore interno. Riprova più tardi.' });
    }

    // Email di conferma all'utente + notifica interna
    const resend = new Resend(env.RESEND_API_KEY);
    try {
      await resend.emails.send({
        from: env.RESEND_FROM_EMAIL,
        to: email,
        subject: 'Abbiamo ricevuto la tua richiesta',
        html: `<p>Ciao ${nome},</p><p>abbiamo ricevuto la tua richiesta (categoria: <b>${categoria}</b>). Ti ricontatteremo entro 48 ore.</p><p>Grazie,<br/>Il team</p>`
      });
      await resend.emails.send({
        from: env.RESEND_FROM_EMAIL,
        to: env.INTERNAL_NOTIFY_EMAIL,
        subject: `Nuova richiesta: ${categoria} - ${nome}`,
        html: `<p><b>Nome:</b> ${nome}<br/><b>Email:</b> ${email}<br/><b>Tel:</b> ${telefono || '-'}<br/><b>Categoria:</b> ${categoria}</p><p>${descrizione}</p>`
      });
    } catch (e) {
      console.error('Resend error:', e);
      // Non blocchiamo la risposta: il dato è già salvato
    }

    return { success: true };
  }
};
