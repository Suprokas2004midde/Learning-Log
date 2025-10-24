import {useState} from "react";

function SubmitButton(boolValue) {
    const [submit, setSubmit] = useState("Submit Now");


    function submitted(e) {
        e.preventDefault();
        setSubmit("Submitted");
        boolValue.onSend(true);
    }

    return (
        <div>
            <div className="pt-2 flex items-center justify-between gap-4">
                <button
                    type="submit"
                    className={`inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-medium text-white transition
                  ${submit === "Submitted"
                        ? "bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-400/40"
                        : "bg-cyan-600 hover:bg-cyan-700 focus:ring-cyan-400/40"}
                  focus:outline-none focus:ring-4 shadow-lg shadow-black/20`} onClick={submitted}
                >
                    {submit}
                </button>

                {/* Optional: custom button component */}
                {/* <Done label={submit} onClick={submitted} /> */}
            </div>
        </div>
    )
}

export default SubmitButton;