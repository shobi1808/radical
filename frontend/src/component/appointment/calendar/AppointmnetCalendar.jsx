import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./AppointmnetCalendar.css";

const AppointmentCalendar = ({
  value,
  onChange,
  type = "date",
  placeholder,
  minDate,
  filterTime,
}) => {
  const getSelectedValue = () => {
    if (!value) return null;

    if (type === "time") {
      const [hours, minutes] = value.split(":");

      const date = new Date();

      date.setHours(
        Number(hours),
        Number(minutes),
        0,
        0
      );

      return date;
    }

    return new Date(`${value}T00:00:00`);
  };

  const handleChange = (selected) => {
    if (!selected) {
      onChange("");
      return;
    }

    if (type === "time") {
      const hours = String(
        selected.getHours()
      ).padStart(2, "0");

      const minutes = String(
        selected.getMinutes()
      ).padStart(2, "0");

      onChange(`${hours}:${minutes}`);
    } else {
      const year = selected.getFullYear();

      const month = String(
        selected.getMonth() + 1
      ).padStart(2, "0");

      const day = String(
        selected.getDate()
      ).padStart(2, "0");

      onChange(`${year}-${month}-${day}`);
    }
  };

  return (
    <DatePicker
      selected={getSelectedValue()}
      onChange={handleChange}
      className="form-control appointment-calendar-input"
      wrapperClassName="appointment-calendar-wrapper"
      calendarClassName="appointment-calendar"
      placeholderText={placeholder}
      showTimeSelect={type === "time"}
      showTimeSelectOnly={type === "time"}
      timeIntervals={15}
      timeCaption="Time"
      dateFormat={
        type === "time" ? "h:mm aa" : "dd/MM/yyyy"
      }
      minDate={type === "date" ? minDate : undefined}
      filterTime={type === "time" ? filterTime : undefined}
      showIcon
      toggleCalendarOnIconClick
      autoComplete="off"
    />
  );
};

export default AppointmentCalendar;