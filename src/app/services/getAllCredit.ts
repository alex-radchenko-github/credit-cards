import { createClient } from "@supabase/supabase-js";
import { ICreditCards } from "@/app/app.interface";

function getSupabaseClient() {
	const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
	const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
	return createClient(url, key);
}

export async function getAllCredit() {
	const supabase = getSupabaseClient();
	const { data } = await supabase.from("creditcards").select();
	return data;
}

export async function addCard(cardData: Partial<ICreditCards>) {
	const supabase = getSupabaseClient();
	return supabase.from("creditcards").insert(cardData);
}
