import React from "react";
import { Card, CardBody, Badge, Button } from "reactstrap";
import { Trash2, Check, Clock, RefreshCw, Edit2, AlertCircle, Info, AlertTriangle, Bell } from "lucide-react";
import moment from "moment";
import { REMIND_BEFORE_OPTIONS } from "../utils/constants";

const ReminderCard = ({ reminder, onDelete, onStatusChange, onEdit }) => {
  const priorityConfig = {
    high: {
      color: "#f5365c",
      label: "High Priority",
      icon: <AlertCircle size={14} className="mr-1" />,
      bg: "rgba(245, 54, 92, 0.05)"
    },
    medium: {
      color: "#fb6340",
      label: "Medium Priority",
      icon: <AlertTriangle size={14} className="mr-1" />,
      bg: "rgba(251, 99, 64, 0.05)"
    },
    low: {
      color: "#2dce89",
      label: "Low Priority",
      icon: <Info size={14} className="mr-1" />,
      bg: "rgba(45, 206, 137, 0.05)"
    },
  };

  const config = priorityConfig[reminder.priority] || priorityConfig.medium;
  const statusClass = reminder.status === "completed" ? "status-completed" : "";

  return (
    <Card
      className={`mb-3 shadow-sm border-0 transition-all ${statusClass}`}
      style={{
        borderLeft: `5px solid ${config.color}`,
        backgroundColor: reminder.status === "completed" ? "#f8f9fe" : config.bg
      }}
    >
      <CardBody className="d-flex justify-content-between align-items-center py-3">
        <div style={{ flex: 1 }}>
          <div className="d-flex align-items-center mb-1 flex-wrap gap-2">
            <h5 className="mb-0 font-weight-bold mr-2" style={{
              fontSize: '1.1rem',
              textDecoration: reminder.status === "completed" ? 'line-through' : 'none',
              color: reminder.status === "completed" ? '#8898aa' : '#32325d'
            }}>
              {reminder.title}
            </h5>
            <div className="d-flex gap-1">
              <Badge
                color="primary"
                className="text-uppercase px-2"
                style={{ fontSize: '0.65rem', letterSpacing: '1px' }}
              >
                {reminder.category}
              </Badge>
              <Badge
                style={{
                  backgroundColor: config.color,
                  fontSize: '0.65rem',
                  letterSpacing: '1px'
                }}
                className="text-uppercase px-2 text-white d-flex align-items-center"
                color={config.color}
              >
                {config.icon} {reminder.priority}
              </Badge>
            </div>
          </div>

          <p className="text-muted small mb-2" style={{ fontStyle: reminder.status === "completed" ? 'italic' : 'normal' }}>
            {reminder.description}
          </p>

          <div className="d-flex align-items-center small flex-wrap gap-3">
            <div className="d-flex align-items-center text-muted">
              <Clock size={14} className="mr-1" />
              <span>{moment(reminder.dueDate).format("MMM DD, YYYY · hh:mm A")}</span>
            </div>
            {reminder.recurring !== "none" && (
              <div className="d-flex align-items-center" style={{ color: "#ff8c00" }}>
                <RefreshCw size={12} className="mr-1" />
                <span className="font-weight-bold text-capitalize">{reminder.recurring}</span>
              </div>
            )}
            {reminder.remindBefore && (
              <div className="d-flex align-items-center text-muted">
                <Bell size={12} className="mr-1 text-warning" />
                <span>{REMIND_BEFORE_OPTIONS.find(opt => opt.value === reminder.remindBefore)?.label || reminder.remindBefore}</span>
              </div>
            )}
          </div>
        </div>

        <div className="d-flex align-items-center ml-3">
          {reminder.status !== "completed" ? (
            <>
              <Button
                outline
                color="success"
                size="sm"
                className="rounded-circle mr-2 p-1 d-flex align-items-center justify-content-center"
                style={{ width: '32px', height: '32px', border: '1px solid #2dce89' }}
                onClick={() => onStatusChange(reminder._id, "completed")}
                title="Mark as Done"
              >
                <Check size={16} />
              </Button>
              <Button
                outline
                color="primary"
                size="sm"
                className="rounded-circle mr-2 p-1 d-flex align-items-center justify-content-center"
                style={{ width: '32px', height: '32px', border: '1px solid #5e72e4' }}
                onClick={() => onEdit(reminder)}
                title="Edit"
              >
                <Edit2 size={16} />
              </Button>
            </>
          ) : (
            <Button
              outline
              color="info"
              size="sm"
              className="rounded-circle mr-2 p-1 d-flex align-items-center justify-content-center"
              style={{ width: '32px', height: '32px' }}
              onClick={() => onStatusChange(reminder._id, "pending")}
              title="Mark as Pending"
            >
              <RefreshCw size={16} />
            </Button>
          )}
          <Button
            outline
            color="danger"
            size="sm"
            className="rounded-circle p-1 d-flex align-items-center justify-content-center"
            style={{ width: '32px', height: '32px', border: '1px solid #f5365c' }}
            onClick={() => onDelete(reminder._id)}
            title="Delete"
          >
            <Trash2 size={16} />
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};

export default ReminderCard;
