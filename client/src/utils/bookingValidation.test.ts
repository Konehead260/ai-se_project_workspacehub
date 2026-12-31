import { describe, expect, it } from "vitest";
import {
  validateBookingFormState,
  type BookingFormState,
} from "./bookingValidation";

const validFormState: BookingFormState = {
  title: "Sprint planning",
  description: "Weekly planning session",
  startsAt: "2026-01-01T10:00",
  endsAt: "2026-01-01T11:00",
};

describe("validateBookingFormState", () => {
  it("returns no errors for a valid form", () => {
    expect(validateBookingFormState(validFormState)).toEqual({});
  });

  it("returns required-field errors when title and times are missing", () => {
    expect(
      validateBookingFormState({
        ...validFormState,
        title: "",
        startsAt: "",
        endsAt: "",
      }),
    ).toEqual({
      title: "Title is required.",
      startsAt: "Start time is required.",
      endsAt: "End time is required.",
    });
  });

  it("returns a length error for a one-character title", () => {
    expect(
      validateBookingFormState({
        ...validFormState,
        title: "A",
      }),
    ).toEqual({
      title: "Title must be at least 2 characters.",
    });
  });

  it("returns an error for an invalid start date", () => {
    expect(
      validateBookingFormState({
        ...validFormState,
        startsAt: "not-a-date",
      }),
    ).toEqual({
      startsAt: "Start time must be a valid date.",
    });
  });

  it("returns an error when the end time is before the start time", () => {
    expect(
      validateBookingFormState({
        ...validFormState,
        endsAt: "2026-01-01T09:00",
      }),
    ).toEqual({
      endsAt: "End time must be after start time.",
    });
  });

  it("returns an error when the end time equals the start time", () => {
    expect(
      validateBookingFormState({
        ...validFormState,
        endsAt: validFormState.startsAt,
      }),
    ).toEqual({
      endsAt: "End time must be after start time.",
    });
  });
});
