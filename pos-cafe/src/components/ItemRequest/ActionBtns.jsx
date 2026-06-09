import { Icons } from "../../constants/icons"

const ACTION_CONFIG = {
  delete: {
    title: "Delete Request",
    message: "Are you sure you want to delete this request?",
    icon: Icons.delete,
    color: "bg-red-500",
    confirmText: "Delete",
  },

  save: {
    title: "Save Request",
    message: "Do you want to save this request?",
    icon: Icons.save,
    color: "bg-blue-500",
    confirmText: "Save",
  },

  submit: {
    title: "Submit Request",
    message: "Are you sure you want to submit this request?",
    icon: Icons.submitArrow,
    color: "bg-green-600",
    confirmText: "Submit",
  },

  cancel: {
    title: "Cancel Request",
    message: "This will mark the request as cancelled.",
    icon: Icons.close,
    color: "bg-gray-500",
    confirmText: "Cancel",
  }
}

export default ACTION_CONFIG