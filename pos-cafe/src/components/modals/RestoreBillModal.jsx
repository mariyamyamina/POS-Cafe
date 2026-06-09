import { Icons } from '../../constants/icons'

const RestoreBillModal = ({ open, bills, onSelect, onDelete, onClose }) => {
    if (!open) return null

    const billsList = Object.values(bills || {}).filter(Boolean)

    return (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">
            <div className="bg-white w-[420px] rounded-xl p-4">
              
               {billsList.length > 0 ? (
                <h2 className="font-bold text-primary mb-3">
                   Reserved Bills
                </h2>
               ) : ( " ")}
                
                {/* EMPTY STATE */}
                {billsList.length === 0 ? (
                    <div className="p-6 flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mb-4">
                            <Icons.refresh className="w-8 h-8 text-orange-500" />
                        </div>
                        <p className="text-gray-500 font-medium">
                            No bills available for restoring
                        </p>

                        <button
                            onClick={onClose}
                            className="mt-4 px-4 py-2 bg-orange-500 rounded-md"
                        >
                            Close
                        </button>
                    </div>
                ) : (

                    
                    billsList.map((bill) => (
                        <>
                       
                            
                            <div
                                key={bill.id}
                                className="flex justify-between items-center border-b py-2"
                            >

                                {/* SELECT BILL */}
                                <button
                                    onClick={() => onSelect(bill)}
                                    className="w-full flex justify-between items-center px-3 py-2 rounded-md hover:bg-gray-100 transition"
                                >
                                    <div className="flex flex-col">
                                        <span className="font-medium text-text">
                                            {bill.id}
                                        </span>
                                        <span className="text-xs text-gray-500">
                                            Tap to restore
                                        </span>
                                    </div>

                                    <span className="font-bold text-primary">
                                        ₹{bill.payable.toFixed(2)}
                                    </span>
                                </button>

                                {/* DELETE */}
                                <button
                                    onClick={() => onDelete(bill.id)}
                                    className="p-2 rounded-md text-red-500 hover:bg-red-100 hover:text-red-600 active:scale-90 transition-all duration-150"
                                >
                                    <Icons.close className="w-5 h-5" />
                                </button>
                            </div>
                        </>
                    ))
                )}

                {/* CLOSE */}
                {billsList.length > 0 && (
                    <button
                        onClick={onClose}
                        className="mt-3 w-full bg-gray-200 py-2 rounded-md"
                    >
                        Close
                    </button>
                )}

            </div>
        </div>
    )
}

export default RestoreBillModal