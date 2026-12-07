// ============================================
// CONFIGURAZIONE - MODIFICA QUESTI VALORI
// ============================================
const SUPABASE_URL = 'https://IL-TUO-PROGETTO.supabase.co';
const SUPABASE_ANON_KEY = 'LA-TUA-ANON-KEY';
const RESEND_API_KEY = 're_LA-TUA-API-KEY'; // ATTENZIONE: visibile nel browser. Usa solo per test.

// ============================================
// LOGICA FORM
// ============================================
document.getElementById('richiestaForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const btn = document.getElementById('submitBtn');
    const msgDiv = document.getElementById('messaggio');
    
    btn.disabled = true;
    btn.textContent = 'Invio in corso...';
    msgDiv.classList.add('hidden');

    const formData = {
        nome: document.getElementById('nome').value,
        email: document.getElementById('email').value,
        telefono: document.getElementById('telefono').value || null,
        categoria: document.getElementById('categoria').value,
        descrizione: document.getElementById('descrizione').value,
        stato: 'nuova',
        created_at: new Date().toISOString()
    };

    try {
        // 1. Salva su Supabase (REST API)
        const supabaseRes = await fetch(`${SUPABASE_URL}/rest/v1/richieste`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'apikey': SUPABASE_ANON_KEY,
                'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
                'Prefer': 'return=minimal'
            },
            body: JSON.stringify(formData)
        });

        if (!supabaseRes.ok) {
            const err = await supabaseRes.text();
            throw new Error('Supabase: ' + err);
        }

        // 2. Invia email di conferma via Resend
        // NOTA: chiamata diretta dal browser. Per produzione, sposta su un server.
        const emailRes = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${RESEND_API_KEY}`
            },
            body: JSON.stringify({
                from: 'Associazione <onboarding@resend.dev>',
                to: [formData.email],
                subject: 'Abbiamo ricevuto la tua richiesta',
                html: `<p>Ciao ${formData.nome},</p><p>abbiamo ricevuto la tua richiesta (categoria: <b>${formData.categoria}</b>). Ti ricontatteremo entro 48 ore.</p><p>Grazie,<br/>Il team</p>`
            })
        });

        if (!emailRes.ok) {
            console.warn('Email non inviata, ma dati salvati.');
        }

        // Successo
        msgDiv.className = 'mb-6 p-4 rounded-lg text-center bg-green-50 border border-green-300 text-green-800';
        msgDiv.textContent = 'Richiesta inviata! Ti ricontatteremo entro 48 ore.';
        msgDiv.classList.remove('hidden');
        document.getElementById('richiestaForm').reset();

    } catch (error) {
        console.error(error);
        msgDiv.className = 'mb-6 p-4 rounded-lg text-center bg-red-50 border border-red-300 text-red-800';
        msgDiv.textContent = 'Errore: ' + error.message;
        msgDiv.classList.remove('hidden');
    } finally {
        btn.disabled = false;
        btn.textContent = 'Invia richiesta';
    }
});
