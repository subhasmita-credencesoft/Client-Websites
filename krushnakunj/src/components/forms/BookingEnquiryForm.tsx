"use client";
import { useEffect, type FormEvent } from "react";
import { resortProfile, roomCatalog } from "@/content/resort";
import { useAppDispatch, useAppSelector } from "@/store";
import {
  setEnquiryErrors,
  updateEnquiryField,
  validateEnquiryForm,
  type EnquiryFormFields,
} from "@/store/enquirySlice";

export default function BookingEnquiryForm() {
  const { form, errors } = useAppSelector((state) => state.enquiry);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const selectedRoomParam = new URLSearchParams(window.location.search).get("room");
    const matchedRoom = roomCatalog.find((room) => room.id === selectedRoomParam || room.name === selectedRoomParam);
    if (matchedRoom) dispatch(updateEnquiryField({ key: "room", value: matchedRoom.name }));
  }, [dispatch]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const channel = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    const now = new Date();
    const todayIsoDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    const validationErrors = validateEnquiryForm(form, todayIsoDate);

    dispatch(setEnquiryErrors(validationErrors));
    const firstInvalidField = Object.keys(validationErrors)[0];
    if (firstInvalidField) {
      document.getElementById(`enquiry-${firstInvalidField}`)?.focus();
      return;
    }

    const messageLines = [
      `Hello ${resortProfile.fullName}, I would like to enquire about a stay.`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Check-in: ${form.checkIn}`,
      `Check-out: ${form.checkOut}`,
      `Guests: ${form.guests}`,
      form.room && `Room: ${form.room}`,
      form.message && `Note: ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    if (channel === "email") {
      location.href = `mailto:${resortProfile.email}?subject=${encodeURIComponent("Stay enquiry")}&body=${encodeURIComponent(messageLines)}`;
    } else {
      window.open(`https://wa.me/${resortProfile.whatsapp}?text=${encodeURIComponent(messageLines)}`, "_blank", "noopener");
    }
  };

  const renderField = (key: keyof EnquiryFormFields, label: string, type = "text", autoComplete?: string) => (
    <label htmlFor={`enquiry-${key}`}>
      <span className="label-caps">{label}</span>
      <input
        id={`enquiry-${key}`}
        type={type}
        autoComplete={autoComplete}
        min={type === "number" ? 1 : undefined}
        value={form[key]}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `enquiry-error-${key}` : undefined}
        onChange={(event) =>
          dispatch(
            updateEnquiryField({
              key,
              value: type === "number" ? Number(event.target.value) : event.target.value,
            }),
          )
        }
      />
      {errors[key] && <em id={`enquiry-error-${key}`}>{errors[key]}</em>}
    </label>
  );

  return (
    <section className="content-section content-section--dark enquiry-section" id="book">
      <div>
        <p className="label-caps content-section__eyebrow">Book your stay</p>
        <h2>Come for the weekend</h2>
        <p>Fill in your dates and send them on WhatsApp or email. Your booking is confirmed only when the host replies.</p>
        <p className="enquiry-section__phones">
          {resortProfile.phones.map((phoneNumber) => (
            <a key={phoneNumber} href={`tel:${phoneNumber.replace(/\s/g, "")}`}>
              {phoneNumber}
            </a>
          ))}
        </p>
      </div>
      <form className="enquiry-section__form" onSubmit={handleSubmit} noValidate>
        {renderField("name", "Name", "text", "name")}
        {renderField("phone", "Phone", "tel", "tel")}
        {renderField("checkIn", "Check-in", "date")}
        {renderField("checkOut", "Check-out", "date")}
        {renderField("guests", "Guests", "number")}
        <label htmlFor="enquiry-room">
          <span className="label-caps">Room</span>
          <select
            id="enquiry-room"
            value={form.room}
            onChange={(event) => dispatch(updateEnquiryField({ key: "room", value: event.target.value }))}
          >
            <option value="">Any room</option>
            {roomCatalog.map((room) => (
              <option key={room.id}>{room.name}</option>
            ))}
          </select>
        </label>
        <label className="enquiry-section__field--wide" htmlFor="enquiry-message">
          <span className="label-caps">Anything else?</span>
          <textarea
            id="enquiry-message"
            rows={3}
            value={form.message}
            onChange={(event) => dispatch(updateEnquiryField({ key: "message", value: event.target.value }))}
          />
        </label>
        <div className="enquiry-section__field--wide enquiry-section__actions">
          <button className="button button--primary label-caps" value="whatsapp">
            Send on WhatsApp
          </button>
          <button className="button label-caps" value="email">
            Send by email
          </button>
        </div>
      </form>
    </section>
  );
}
