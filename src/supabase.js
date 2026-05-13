// Configuração do Cliente Supabase
const supabaseUrl = 'https://yaabhfvzwrkzedwwljgb.supabase.co';

// Chave pública (Publishable Key) enviada com segurança para clientes frontend
const supabasePublishableKey = 'sb_publishable_ZBObJrQtvxDw57M5oHqNlw_nAYDmyws';

// Inicializa o cliente do Supabase globalmente
if (typeof supabase !== 'undefined' && supabasePublishableKey) {
    window.supabaseClient = supabase.createClient(supabaseUrl, supabasePublishableKey);
    console.log('Supabase Client inicializado com sucesso.');
} else {
    window.supabaseClient = null;
    console.warn('⚠️ Falha ao carregar o SDK do Supabase ou a chave configurada.');
}
