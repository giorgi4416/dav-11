import { useState } from 'react'
import './RatingCard.css'
import ThankYou from './ThankYou'

export default function RatingCard() {
    const [selected, setSelected] = useState(null)
    const [submitted, setSubmitted] = useState(false)

    const handleSelect = (num) => {
        setSelected(num)
    }

    const handleSubmit = () => {
        if (selected === null) return
        setSubmitted(true)
    }

    if (submitted) {
        return <ThankYou selected={selected} />
    }

    return (
        <div className="card">
            <div className="star-icon">
                <span>★</span>
            </div>

            <h2 className="title">How did we do?</h2>
            <p className="description">
                Please let us know how we did with your support request.
                All feedback is appreciated to help us improve our offering!
            </p>

            <div className="ratings">
                {[1, 2, 3, 4, 5].map(num => (
                    <button
                        key={num}
                        className={`rating-btn ${selected === num ? 'active' : ''}`}
                        onClick={() => handleSelect(num)}
                    >
                        {num}
                    </button>
                ))}
            </div>

            <button
                className={`submit-btn ${selected === null ? 'disabled' : ''}`}
                onClick={handleSubmit}
            >
                SUBMIT
            </button>
        </div>
    )
}
