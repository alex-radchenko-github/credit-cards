'use client'
import CreditCard from "@/app/components/CreditCards";
import {getAllCredit} from "@/app/services/getAllCredit";
import {ICreditCards} from "@/app/app.interface";
import {useQuery} from "@tanstack/react-query";

export function Sup() {
	const {data} = useQuery({
		queryKey: ["getCards"],
		queryFn: getAllCredit
	});

	return (
		<div className="space-y-6">
			{data?.map((card: ICreditCards) => (
				<div key={card.id}>
					<CreditCard
						id={card.id}
						type={card.type_credit_card}
						isDefault={card.default_card}
						card_number={card.card_number}
						expiration_date={card.expiration_date}
					/>
				</div>
			))}
		</div>
	);
}

