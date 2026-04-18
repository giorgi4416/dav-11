import './RatingCard.css'

export default function ThankYou({ selected }) {
    return (
        <div className="card card-center">
            <div className="thankyou-image">
                <img src="/rating-illustration.png" alt="rating" />
            </div>

            <div className="selected-badge">
                You selected {selected} out of 5
            </div>

            <h2 className="title">Thank you!</h2>
            <p className="description">
                We appreciate you taking the time to give a rating.
                If you ever need more support, don't hesitate to get in touch!
            </p>
        </div>
    )
}
