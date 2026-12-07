<script>
  import { enhance } from '$app/forms';
  let submitting = false;
  let messaggio = '';
  let errore = '';

  export let form;

  $: if (form?.success) {
    messaggio = 'Richiesta inviata! Ti ricontatteremo entro 48 ore.';
    errore = '';
  } else if (form?.error) {
    errore = form.error;
    messaggio = '';
  }
</script>

<svelte:head>
  <title>Un punto di riferimento concreto per i tuoi diritti</title>
  <meta name="description" content="Professionisti al tuo fianco per orientarti, velocizzare pratiche e ottenere condizioni migliori." />
</svelte:head>

<!-- HERO -->
<section class="bg-gradient-to-br from-blue-900 to-blue-700 text-white">
  <div class="max-w-5xl mx-auto px-6 py-24 text-center">
    <h1 class="text-4xl md:text-6xl font-bold mb-6">
      Un punto di riferimento concreto per i tuoi diritti e i tuoi servizi
    </h1>
    <p class="text-xl md:text-2xl mb-10 text-blue-100">
      Avvocati, medici, assistenti sociali, mediatori, agenti, formatori e operatori
      al tuo fianco per orientarti, velocizzare pratiche e ottenere condizioni migliori.
    </p>
    <div class="flex flex-col sm:flex-row gap-4 justify-center">
      <a href="#modulo" class="bg-white text-blue-900 font-semibold px-8 py-4 rounded-lg hover:bg-blue-50 transition">
        Richiedi assistenza
      </a>
      <a href="#aggregazione" class="border-2 border-white text-white font-semibold px-8 py-4 rounded-lg hover:bg-white/10 transition">
        Unisciti al gruppo
      </a>
    </div>
  </div>
</section>

<!-- COME FUNZIONA -->
<section class="max-w-5xl mx-auto px-6 py-20">
  <h2 class="text-3xl font-bold text-center mb-12">Come funziona</h2>
  <div class="grid md:grid-cols-3 gap-8">
    {#each [
      { n: '1', t: 'Compili il modulo', d: 'Ci racconti la tua necessità: una diffida, una pratica, una bolletta, un\'installazione.' },
      { n: '2', t: 'Ti ricontattiamo', d: 'Un professionista competente analizza la tua richiesta e ti contatta entro 48 ore.' },
      { n: '3', t: 'Agiamo insieme', d: 'Ti supportiamo operativamente o ti mettiamo in contatto con il professionista giusto.' }
    ] as step}
      <div class="bg-white rounded-xl shadow p-8 text-center">
        <div class="w-12 h-12 mx-auto mb-4 rounded-full bg-blue-900 text-white flex items-center justify-center text-xl font-bold">{step.n}</div>
        <h3 class="text-xl font-semibold mb-2">{step.t}</h3>
        <p class="text-gray-600">{step.d}</p>
      </div>
    {/each}
  </div>
</section>

<!-- AREE DI INTERVENTO -->
<section class="bg-gray-50 py-20">
  <div class="max-w-6xl mx-auto px-6">
    <h2 class="text-3xl font-bold text-center mb-12">Aree di intervento</h2>
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
      {#each [
        { i: '⚖️', t: 'Legale e diffide' },
        { i: '🏥', t: 'Salute e assistenza' },
        { i: '🏠', t: 'Casa e utenze' },
        { i: '🤝', t: 'Mediazione e credito' },
        { i: '🎓', t: 'Formazione' }
      ] as area}
        <div class="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition">
          <div class="text-4xl mb-3">{area.i}</div>
          <p class="font-medium">{area.t}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- MODULO -->
<section id="modulo" class="max-w-3xl mx-auto px-6 py-20">
  <h2 class="text-3xl font-bold text-center mb-4">Richiedi assistenza</h2>
  <p class="text-center text-gray-600 mb-10">
    Compila il modulo: ti ricontatteremo entro 48 ore per capire come aiutarti.
  </p>

  {#if messaggio}
    <div class="bg-green-50 border border-green-300 text-green-800 p-4 rounded-lg mb-6">{messaggio}</div>
  {/if}
  {#if errore}
    <div class="bg-red-50 border border-red-300 text-red-800 p-4 rounded-lg mb-6">{errore}</div>
  {/if}

  <form method="POST" use:enhance={() => {
    submitting = true;
    return async ({ update }) => { await update(); submitting = false; };
  }} class="bg-white rounded-xl shadow p-8 space-y-5">

    <div class="grid md:grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium mb-1">Nome e cognome *</label>
        <input type="text" name="nome" required class="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Email *</label>
        <input type="email" name="email" required class="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
      </div>
    </div>

    <div class="grid md:grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium mb-1">Telefono</label>
        <input type="tel" name="telefono" class="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" />
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Categoria *</label>
        <select name="categoria" required class="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500">
          <option value="">Seleziona...</option>
          <option value="legale">Legale / Diffida</option>
          <option value="salute">Salute / Assistenza</option>
          <option value="casa">Casa / Utenze</option>
          <option value="credito">Mediazione / Credito</option>
          <option value="formazione">Formazione</option>
          <option value="altro">Altro</option>
        </select>
      </div>
    </div>

    <div>
      <label class="block text-sm font-medium mb-1">Descrizione della richiesta *</label>
      <textarea name="descrizione" rows="5" required class="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500" placeholder="Descrivi brevemente la tua situazione..."></textarea>
    </div>

    <div class="flex items-start gap-3">
      <input type="checkbox" name="privacy" required id="privacy" class="mt-1" />
      <label for="privacy" class="text-sm text-gray-600">
        Acconsento al trattamento dei dati secondo la <a href="/privacy" class="text-blue-700 underline">Privacy Policy</a>.
      </label>
    </div>

    <button type="submit" disabled={submitting}
      class="w-full bg-blue-900 text-white font-semibold py-4 rounded-lg hover:bg-blue-800 transition disabled:opacity-50">
      {submitting ? 'Invio in corso...' : 'Invia richiesta'}
    </button>
  </form>
</section>

<!-- AGGREGAZIONE -->
<section id="aggregazione" class="bg-blue-900 text-white py-20">
  <div class="max-w-3xl mx-auto px-6 text-center">
    <h2 class="text-3xl font-bold mb-4">Unisciti al gruppo</h2>
    <p class="text-blue-100 mb-8">
      Stiamo raccogliendo adesioni per negoziare collettivamente offerte luce, gas,
      installazioni clima e fotovoltaico. Più siamo, migliori sono le condizioni.
    </p>
    <a href="#modulo" class="inline-block bg-white text-blue-900 font-semibold px-8 py-4 rounded-lg hover:bg-blue-50 transition">
      Voglio essere contattato
    </a>
  </div>
</section>

<footer class="bg-gray-900 text-gray-400 py-8 text-center text-sm">
  <p>© {new Date().getFullYear()} Associazione — Tutti i diritti riservati</p>
  <p class="mt-2">Privacy Policy · Cookie Policy · Contatti</p>
</footer>
