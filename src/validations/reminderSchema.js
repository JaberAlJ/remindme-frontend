import * as yup from "yup";

export const reminderSchema = yup.object().shape({
  title: yup.string().required("Title is required").min(3, "Title must be at least 3 characters"),
  description: yup.string().max(200, "Description cannot exceed 200 characters"),
  category: yup.string().required("Category is required"),
  priority: yup.string().oneOf(["low", "medium", "high"]).required("Priority is required"),
  dueDate: yup.string().required("Due date is required"),
  recurring: yup.string().oneOf(["none", "daily", "weekly", "monthly"]).required("Recurring is required"),
  remindBefore: yup.string().required("Reminder time is required"),
});
