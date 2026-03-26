import {addCard} from "@/app/services/getAllCredit";
import {CardTypes, MastercardLogo, PaypalLogo, VisaLogo} from "@/app/components/CreditCards";
import {useQueryClient} from "@tanstack/react-query";
import React from "react";
import {useForm} from "react-hook-form";

interface ModalProps {
	onClose: () => void;
	children: React.ReactNode;
}

const CARD_TYPE_OPTIONS = [
	{type: CardTypes.VISA, logo: <VisaLogo/>},
	{type: CardTypes.MASTERCARD, logo: <MastercardLogo/>},
	{type: CardTypes.PAYPAL, logo: <PaypalLogo/>},
];

const Modal: React.FC<ModalProps> = ({onClose, children}) => {

	const {register, handleSubmit, setValue, watch, formState: {errors}} = useForm();
	const selectedType = watch("type_credit_card");

	const queryClient = useQueryClient()
	const onSubmit = (data: any) => {
		addCard(data)
		onClose()
		queryClient.invalidateQueries(["getCards"])
	}

	return (
		<div
			className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50"
		>
			<div
				className="rounded-b-2xl bg-white h-64 w-96"
				onClick={e => e.stopPropagation()}
			>
				<form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded-lg shadow-lg w-96 flex flex-wrap">
					<div className="w-1/2 pr-2">
						<div className="mb-4">
							<label className="block text-sm font-semibold mb-2" htmlFor="first_name">First Name</label>
							<input
								{...register("first_name", {required: true})}
								className="w-full px-3 py-2 text-sm leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
								id="first_name" type="text" placeholder="First Name"/>
							{errors.first_name && <span>This field is required</span>}
						</div>
						<div className="mb-4">
							<label className="block text-sm font-semibold mb-2" htmlFor="last_name">Last name</label>
							<input
								{...register("last_name", {required: true})}
								className="w-full px-3 py-2 text-sm leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
								id="last_name" type="text" placeholder="Last Name"/>
							{errors.last_name && <span>This field is required</span>}
						</div>
						<div className="mb-4">
							<label className="block text-sm font-semibold mb-2" htmlFor="card_number">Card Number</label>
							<input
								{...register("card_number", {required: true})}
								className="w-full px-3 py-2 text-sm leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
								id="card_number" type="text" placeholder="1234 5678 9012 3456"/>
							{errors.card_number && <span>This field is required</span>}
						</div>
					</div>
					<div className="w-1/2 pl-2">
						<div className="mb-4">
							<label className="block text-sm font-semibold mb-2" htmlFor="expiration_date">Expiration</label>
							<input
								{...register("expiration_date", {required: true})}
								className="w-full px-3 py-2 text-sm leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
								id="expiration_date" type="text" placeholder="MM/YY"/>
							{errors.expiration_date && <span>This field is required</span>}
						</div>
						<div className="mb-4">
							<label className="block text-sm font-semibold mb-2" htmlFor="cvv_number">CVV</label>
							<input
								{...register("cvv_number", {required: true})}
								className="w-full px-3 py-2 text-sm leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
								id="cvv_number" type="password" placeholder="123"/>
							{errors.cvv_number && <span>This field is required</span>}
						</div>
					</div>
					<div className="w-full mb-4">
						<label className="block text-sm font-semibold mb-2">Card Type</label>
						<input type="hidden" {...register("type_credit_card", {required: true})} />
						<div className="flex space-x-3">
							{CARD_TYPE_OPTIONS.map(({type, logo}) => (
								<button
									key={type}
									type="button"
									onClick={() => setValue("type_credit_card", type)}
									className={`flex items-center justify-center w-20 h-12 rounded-lg border-2 cursor-pointer ${selectedType === type ? 'border-purple-600 bg-purple-50' : 'border-gray-300'}`}
								>
									{logo}
								</button>
							))}
						</div>
						{errors.type_credit_card && <span className="text-red-500 text-xs">Please select a card type</span>}
					</div>
					<div className="w-full flex justify-between items-center mt-4">
						<button onClick={onClose} className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded"
						        type="button">Cancel
						</button>
						<button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
						        type="submit">Submit
						</button>
					</div>
				</form>
				{children}
			</div>
		</div>
	);
};

export default Modal;
