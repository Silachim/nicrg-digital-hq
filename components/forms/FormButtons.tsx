"use client";

type FormButtonsProps = {
  previous?: () => void;
  next?: () => void;
  submit?: boolean;
};

export default function FormButtons({
  previous,
  next,
  submit = false,
}: FormButtonsProps) {
  return (
    <div className="mt-12 flex items-center justify-between">

      <button
        type="button"
        onClick={previous}
        disabled={!previous}
        className="
          rounded-xl
          border
          border-slate-300
          px-6
          py-3
          font-semibold
          disabled:cursor-not-allowed
          disabled:opacity-40
        "
      >
        Previous
      </button>

      {submit ? (
        <button
          type="submit"
          className="
            rounded-xl
            bg-emerald-700
            px-8
            py-3
            font-semibold
            text-white
            transition
            hover:bg-emerald-800
          "
        >
          Submit Application
        </button>
      ) : (
        <button
          type="button"
          onClick={next}
          className="
            rounded-xl
            bg-emerald-700
            px-8
            py-3
            font-semibold
            text-white
            transition
            hover:bg-emerald-800
          "
        >
          Continue
        </button>
      )}

    </div>
  );
}