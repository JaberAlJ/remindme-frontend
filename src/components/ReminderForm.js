import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { reminderSchema } from "../validations/reminderSchema";
import { createReminder, updateReminder } from "../features/reminders/reminderSlice";
import { CATEGORY_GROUPS, REMIND_BEFORE_OPTIONS } from "../utils/constants";
import toast from "react-hot-toast";
import {
  Form,
  FormGroup,
  Label,
  Button,
  Row,
  Col,
} from "reactstrap";
import { PlusCircle, XCircle, Save, Bell } from "lucide-react";

const ReminderForm = ({ editData, onCancelEdit }) => {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(reminderSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "Personal",
      priority: "low",
      dueDate: "",
      recurring: "none",
      remindBefore: 1440
    }
  });

  useEffect(() => {
    if (editData) {
      // Format date for datetime-local input (YYYY-MM-DDTHH:mm)
      const date = new Date(editData.dueDate);
      const formattedDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 16);

      reset({
        ...editData,
        dueDate: formattedDate,
        remindBefore: editData.remindBefore || 1440
      });
    } else {
      reset({
        title: "",
        description: "",
        category: "Personal",
        priority: "low",
        dueDate: "",
        recurring: "none",
        remindBefore: 1440
      });
    }
  }, [editData, reset]);

  const onSubmit = (data) => {
    const promise = editData
      ? dispatch(updateReminder({ id: editData._id, data })).unwrap()
      : dispatch(createReminder(data)).unwrap();

    toast.promise(
      promise,
      {
        loading: editData ? 'Updating reminder...' : 'Creating reminder...',
        success: <b>Reminder {editData ? 'updated' : 'created'} successfully!</b>,
        error: <b>Failed to {editData ? 'update' : 'create'} reminder.</b>,
      }
    );

    if (editData) {
      onCancelEdit();
    } else {
      reset();
    }
  };

  const handleClear = () => {
    if (editData) {
      onCancelEdit();
    } else {
      reset();
    }
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)} className="p-4 bg-white rounded shadow-sm mb-4 border-top border-warning" style={{ borderTopWidth: '4px' }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="m-0 font-weight-bold text-dark">
          {editData ? "Edit Reminder" : "Create New Reminder"}
        </h4>
        {editData && (
          <Button color="link" className="text-muted p-0" onClick={onCancelEdit}>
            <XCircle size={20} />
          </Button>
        )}
      </div>

      <Row>
        <Col md="12">
          <FormGroup>
            <Label className="form-label">Title <span className="text-danger">*</span></Label>
            <input
              type="text"
              {...register("title")}
              placeholder="What do we remind you of?"
              className={`form-input ${errors.title ? "is-invalid" : ""}`}
            />
            {errors.title && <p className="error-message">{errors.title.message}</p>}
          </FormGroup>
        </Col>
      </Row>

      <FormGroup>
        <Label className="form-label">Description</Label>
        <textarea
          {...register("description")}
          placeholder="Add more details here..."
          className={`form-input ${errors.description ? "is-invalid" : ""}`}
          rows="2"
          style={{ resize: 'none' }}
        />
        {errors.description && <p className="error-message">{errors.description.message}</p>}
      </FormGroup>

      <Row>
        <Col md="6">
          <FormGroup>
            <Label className="form-label">Category <span className="text-danger">*</span></Label>
            <select
              {...register("category")}
              className={`form-select ${errors.category ? "is-invalid" : ""}`}
            >
              {CATEGORY_GROUPS.map(group => (
                <optgroup key={group.label} label={group.label}>
                  {group.options.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </optgroup>
              ))}
            </select>
            {errors.category && <p className="error-message">{errors.category.message}</p>}
          </FormGroup>
        </Col>
        <Col md="6">
          <FormGroup>
            <Label className="form-label">Priority <span className="text-danger">*</span></Label>
            <select
              {...register("priority")}
              className={`form-select ${errors.priority ? "is-invalid" : ""}`}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            {errors.priority && <p className="error-message">{errors.priority.message}</p>}
          </FormGroup>
        </Col>
      </Row>

      <Row>
        <Col md="6">
          <FormGroup>
            <Label className="form-label">Due Date <span className="text-danger">*</span></Label>
            <input
              type="datetime-local"
              {...register("dueDate")}
              className={`form-input ${errors.dueDate ? "is-invalid" : ""}`}
            />
            {errors.dueDate && <p className="error-message">{errors.dueDate.message}</p>}
          </FormGroup>
        </Col>
        <Col md="6">
          <FormGroup>
            <Label className="form-label d-flex align-items-center">
              <Bell size={14} className="mr-1 text-warning" />
              Remind Me Before <span className="text-danger">*</span>
            </Label>
            <select
              {...register("remindBefore")}
              className={`form-select ${errors.remindBefore ? "is-invalid" : ""}`}
            >
              {REMIND_BEFORE_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            {errors.remindBefore && <p className="error-message">{errors.remindBefore.message}</p>}
          </FormGroup>
        </Col>
      </Row>

      <Row>
        <Col md="12">
          <FormGroup>
            <Label className="form-label">Recurring</Label>
            <select
              {...register("recurring")}
              className={`form-select ${errors.recurring ? "is-invalid" : ""}`}
            >
              <option value="none">No Repeat</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
            {errors.recurring && <p className="error-message">{errors.recurring.message}</p>}
          </FormGroup>
        </Col>
      </Row>

      <div className="d-flex mt-4 gap-2">
        <Button className="btn-orange flex-grow-1 d-flex align-items-center justify-content-center" type="submit">
          {editData ? (
            <><Save size={18} className="mr-2" /> Save Changes</>
          ) : (
            <><PlusCircle size={18} className="mr-2" /> Add Reminder</>
          )}
        </Button>
        <Button
          outline
          color="secondary"
          type="button"
          onClick={handleClear}
          className="px-4"
        >
          {editData ? "Cancel" : "Clear"}
        </Button>
      </div>
    </Form>
  );
};

export default ReminderForm;
