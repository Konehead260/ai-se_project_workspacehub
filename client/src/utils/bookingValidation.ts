export interface BookingFormState {
  title: string;
  description: string;
  startsAt: string;
  endsAt: string;
}

export type BookingFormErrors = Partial<
  Record<keyof BookingFormState, string>
>;

export const validateBookingFormState = (
  formState: BookingFormState,
): BookingFormErrors => {
  const errors: BookingFormErrors = {};

  const title = formState.title.trim();
  if (!title) {
    errors.title = "Title is required.";
  } else if (title.length < 2) {
    errors.title = "Title must be at least 2 characters.";
  }

  if (!formState.startsAt) {
    errors.startsAt = "Start time is required.";
  }

  if (!formState.endsAt) {
    errors.endsAt = "End time is required.";
  }

  const startsAt = formState.startsAt
    ? new Date(formState.startsAt).getTime()
    : Number.NaN;
  if (formState.startsAt && !Number.isFinite(startsAt)) {
    errors.startsAt = "Start time must be a valid date.";
  }

  const endsAt = formState.endsAt
    ? new Date(formState.endsAt).getTime()
    : Number.NaN;
  if (formState.endsAt && !Number.isFinite(endsAt)) {
    errors.endsAt = "End time must be a valid date.";
  }

  if (
    Number.isFinite(startsAt) &&
    Number.isFinite(endsAt) &&
    endsAt <= startsAt
  ) {
    errors.endsAt = "End time must be after start time.";
  }

  return errors;
};
