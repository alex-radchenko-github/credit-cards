import { createClient, SupabaseClient } from "@supabase/supabase-js";

let supabase: SupabaseClient;

function getSupabase() {
	if (!supabase) {
		supabase = createClient(
			process.env.NEXT_PUBLIC_SUPABASE_URL!,
			process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
		);
	}
	return supabase;
}

export async function getAllCredit() {
	const {data} = await getSupabase().from("creditcards").select()
	return data
}

export async function addCard(cardData: any) {
	return getSupabase()
		.from('creditcards')
		.insert(cardData)
}
