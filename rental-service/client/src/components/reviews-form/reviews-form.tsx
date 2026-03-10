import React, {
  useState,
  ChangeEvent,
  FormEvent
} from "react";

import "../../../public/css/reviews-form.css"; 
import { useAppDispatch, useAppSelector } from "../../hooks";
import { postOfferCommentAction } from "../../store/api-action";
import { getIsOfferCommentPosting } from "../../store/selectors";

type ReviewsFormProps = {
  offerId: string;
};

function ReviewsForm({ offerId }: ReviewsFormProps) {
  const [rating, setRating] = useState<number | null>(null);
  const [review, setReview] = useState<string>("");
  const [isSent, setIsSent] = useState<boolean>(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const dispatch = useAppDispatch();
  const isPosting = useAppSelector(getIsOfferCommentPosting);

  const isSubmitDisabled = isPosting || rating === null || review.length < 10;

  const handleRatingChange = (evt: ChangeEvent<HTMLInputElement>) => {
    setRating(Number(evt.target.value));
  };

  const handleReviewChange = (evt: ChangeEvent<HTMLTextAreaElement>) => {
    setReview(evt.target.value);
  };

  const handleSubmit = async (evt: FormEvent<HTMLFormElement>) => {
    evt.preventDefault();

    if (rating === null) return;

    setSendError(null);

    try {
      await dispatch(postOfferCommentAction({ offerId, comment: review, rating })).unwrap();

      setIsSent(true);
      setRating(null);
      setReview("");
      setTimeout(() => setIsSent(false), 2000);
    } catch {
      setSendError("Failed to send review. Please try again.");
    }
  };

  return (
    <>
      {/* ОПРЕДЕЛЕНИЕ SVG-СИМВОЛА */}
      <svg width="0" height="0">
        <symbol id="icon-star" viewBox="0 0 13 12">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M6.5 9.644L10.517 12 9.451 7.56 13 4.573l-4.674-.386L6.5 0 4.673 4.187 0 4.573 3.549 7.56 2.483 12 6.5 9.644z"
          />
        </symbol>
      </svg>

      <form className="reviews__form form" onSubmit={handleSubmit}>
        {isSent && (
          <p className="success-message">
            ✔ Review successfully sent!
          </p>
        )}

        {sendError && (
          <p className="error-message">
            {sendError}
          </p>
        )}

        <label className="reviews__label form__label" htmlFor="review">
          Your review
        </label>

        <div className="reviews__rating-form form__rating">
          {[5, 4, 3, 2, 1].map((num) => (
            <React.Fragment key={num}>
              <input
                className="form__rating-input visually-hidden"
                name="rating"
                value={num}
                id={`${num}-stars`}
                type="radio"
                checked={rating === num}
                onChange={handleRatingChange}
              />
              <label
                htmlFor={`${num}-stars`}
                className="reviews__rating-label form__rating-label"
                title="rating"
              >
                <svg className="form__star-image" width="37" height="33">
                  <use xlinkHref="#icon-star"></use>
                </svg>
              </label>
            </React.Fragment>
          ))}
        </div>

        <textarea
          className="reviews__textarea form__textarea"
          id="review"
          name="review"
          placeholder="Tell how was your stay..."
          value={review}
          onChange={handleReviewChange}
        />

        <div className="reviews__button-wrapper">
          <p className="reviews__help">
            To submit review please make sure to set{" "}
            <span className="reviews__star">rating</span> and describe your stay
            with at least <b className="reviews__text-amount">10 characters</b>.
          </p>

          <button
            className="reviews__submit form__submit button"
            type="submit"
            disabled={isSubmitDisabled}
          >
            Submit
          </button>
        </div>
      </form>
    </>
  );
}

export { ReviewsForm };
