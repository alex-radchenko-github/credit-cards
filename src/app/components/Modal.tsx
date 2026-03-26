import {addCard} from "@/app/services/getAllCredit";
import {useQueryClient} from "@tanstack/react-query";
import React, {useState} from "react";
import {useForm} from "react-hook-form";
import {CardTypes, VisaLogo} from "@/app/components/CreditCards";

interface ModalProps {
	onClose: () => void;
	children: React.ReactNode;
}

const MastercardLogoSmall = () => (
	<svg width="32" height="20" viewBox="0 0 41 26" xmlns="http://www.w3.org/2000/svg">
		<rect x="14.856" y="3.205" width="10.974" height="19.72" fill="#F16022"/>
		<path d="M15.552 13.066c0-4.001 1.874-7.564 4.791-9.86C18.209 1.526 15.518.524 12.592.524 5.666.524.051 6.139.051 13.066c0 6.926 5.615 12.541 12.541 12.541 2.926 0 5.617-.998 7.751-2.677-2.917-2.296-4.791-5.86-4.791-9.864z" fill="#E91D25"/>
		<path d="M40.634 13.066c0 6.926-5.615 12.541-12.541 12.541-2.926 0-5.618-.998-7.751-2.677 2.917-2.296 4.791-5.86 4.791-9.864s-1.874-7.564-4.791-9.86C22.475 1.526 25.167.524 28.093.524c6.926 0 12.541 5.615 12.541 12.542z" fill="#F69E1E"/>
	</svg>
);

const PaypalLogoSmall = () => (
	<svg xmlns="http://www.w3.org/2000/svg" width="20" height="24" viewBox="0 0 256 302">
		<path fill="#27346A" d="M217.168 23.507C203.234 7.625 178.046.816 145.823.816h-93.52A13.393 13.393 0 0 0 39.076 12.11L.136 259.077c-.774 4.87 2.997 9.28 7.933 9.28h57.736l14.5-91.971-.45 2.88c1.033-6.501 6.593-11.296 13.177-11.296h27.436c53.898 0 96.101-21.892 108.429-85.221.366-1.873.683-3.696.957-5.477-1.556-.824-1.556-.824 0 0 3.671-23.407-.025-39.34-12.686-53.765"/>
		<path fill="#2790C3" d="M228.897 82.749c-12.328 63.32-54.53 85.221-108.429 85.221H93.024c-6.584 0-12.145 4.795-13.168 11.296L61.817 293.621c-.674 4.262 2.622 8.124 6.934 8.124h48.67a11.71 11.71 0 0 0 11.563-9.88l.474-2.48 9.173-58.136.591-3.213a11.71 11.71 0 0 1 11.562-9.88h7.284c47.147 0 84.064-19.154 94.852-74.55 4.503-23.15 2.173-42.478-9.739-56.054-3.613-4.112-8.1-7.508-13.327-10.28-.283 1.79-.59 3.604-.957 5.477z"/>
	</svg>
);

const cardOptions = [
	{type: CardTypes.VISA, label: 'Visa', logo: <VisaLogo/>},
	{type: CardTypes.MASTERCARD, label: 'Mastercard', logo: <MastercardLogoSmall/>},
	{type: CardTypes.PAYPAL, label: 'PayPal', logo: <PaypalLogoSmall/>},
];

const Modal: React.FC<ModalProps> = ({onClose, children}) => {

	const {register, handleSubmit, formState: {errors}} = useForm();
	const [isModalOpen, setModalOpen] = useState(true);
	const [selectedCard, setSelectedCard] = useState<CardTypes>(CardTypes.VISA);

	const queryClient = useQueryClient()
	const onSubmit = (data: any) => {
		addCard({...data, type_credit_card: selectedCard})
		setModalOpen(false)
		queryClient.invalidateQueries(["getCards"])
	}


	if (!isModalOpen) return null
	return (
		<div
			className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50"
		>
			<div
				className="rounded-b-2xl bg-white w-96"
				onClick={e => e.stopPropagation()}
			>
				<form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded-lg shadow-lg w-96 flex flex-wrap">
					<div className="w-full mb-4">
						<label className="block text-sm font-semibold mb-2">Card Type</label>
						<div className="flex gap-2">
							{cardOptions.map(({type, label, logo}) => (
								<button
									key={type}
									type="button"
									onClick={() => setSelectedCard(type)}
									className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded border-2 transition-colors flex-1 ${
										selectedCard === type
											? 'border-blue-500 bg-blue-50'
											: 'border-gray-200 hover:border-gray-400'
									}`}
								>
									{logo}
									<span className="text-xs font-medium text-gray-600">{label}</span>
								</button>
							))}
						</div>
					</div>
					<div className="w-1/2 pr-2">
						<div className="mb-4">
							<label className="block text-sm font-semibold mb-2" htmlFor="firstname">First Name</label>
							<input
								{...register("first_name", {required: true})}
								className="w-full px-3 py-2 text-sm leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
								id="first_name" type="text" placeholder="First Name"/>
							{errors.firstname && <span>This field is required</span>}
						</div>
						<div className="mb-4">
							<label className="block text-sm font-semibold mb-2" htmlFor="lastname">Last name</label>
							<input
								{...register("last_name", {required: true})}
								className="w-full px-3 py-2 text-sm leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
								id="last_name" type="text" placeholder="Last Name"/>
							{errors.lastname && <span>This field is required</span>}
						</div>
						<div className="mb-4">
							<label className="block text-sm font-semibold mb-2" htmlFor="cardNumber">Card Number</label>
							<input
								{...register("card_number", {required: true})}
								className="w-full px-3 py-2 text-sm leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
								id="cardNumber" type="text" placeholder="1234 5678 9012 3456"/>
							{errors.cardNumber && <span>This field is required</span>}
						</div>
					</div>
					<div className="w-1/2 pl-2">
						<div className="mb-4">
							<label className="block text-sm font-semibold mb-2" htmlFor="expiration">Expiration</label>
							<input
								{...register("expiration_date", {required: true})}
								className="w-full px-3 py-2 text-sm leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
								id="expiration" type="text" placeholder="MM/YY"/>
							{errors.expiration && <span>This field is required</span>}
						</div>
						<div className="mb-4">
							<label className="block text-sm font-semibold mb-2" htmlFor="cvv">CVV</label>
							<input
								{...register("cvv_number", {required: true})}
								className="w-full px-3 py-2 text-sm leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
								id="cvv" type="password" placeholder="123"/>
							{errors.cvv && <span>This field is required</span>}
						</div>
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
