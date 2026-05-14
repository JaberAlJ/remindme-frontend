import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getReminders, deleteReminder, updateReminder } from "../features/reminders/reminderSlice";
import {
  Container,
  Row,
  Col,
  Spinner,
  Card,
  CardBody,
  Input,
  InputGroup,
  InputGroupText,
  Pagination,
  PaginationItem,
  PaginationLink,
  Button
} from "reactstrap";
import ReminderCard from "../components/ReminderCard";
import ReminderForm from "../components/ReminderForm";
import { Search, Filter, List, AlertCircle, CheckCircle, ChevronLeft, ChevronRight, Trash2, ArrowUpDown } from "lucide-react";
import { CATEGORY_GROUPS } from "../utils/constants";
import toast from "react-hot-toast";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { reminders, isLoading } = useSelector((state) => state.reminders);

  // State for search, filter, pagination, and edit
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");
  const [sortOrder, setSortOrder] = useState("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [editReminder, setEditReminder] = useState(null);
  const itemsPerPage = 5;

  useEffect(() => {
    dispatch(getReminders());
  }, [dispatch]);

  const onDelete = (id) => {
    toast((t) => (
      <div className="d-flex align-items-center">
        <div className="mr-3">
          <Trash2 size={20} className="text-danger" />
        </div>
        <div>
          <p className="mb-1 font-weight-bold">Delete this reminder?</p>
          <div className="d-flex gap-2 mt-2">
            <Button
              color="danger"
              size="sm"
              className="px-3"
              onClick={() => {
                dispatch(deleteReminder(id));
                toast.dismiss(t.id);
                toast.success("Reminder deleted");
              }}
            >
              Delete
            </Button>
            <Button
              outline
              color="secondary"
              size="sm"
              className="px-3"
              onClick={() => toast.dismiss(t.id)}
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    ), {
      duration: 5000,
      position: 'top-center',
      style: {
        minWidth: '300px',
        padding: '16px',
        borderRadius: '12px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      }
    });
  };

  const onStatusChange = (id, status) => {
    toast.promise(
      dispatch(updateReminder({ id, data: { status } })),
      {
        loading: 'Updating status...',
        success: 'Status updated successfully',
        error: 'Failed to update status',
      }
    );
  };

  const onEdit = (reminder) => {
    setEditReminder(reminder);
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const onCancelEdit = () => {
    setEditReminder(null);
  };

  // Filter logic
  const filteredReminders = reminders
    .filter(r =>
      (filterCategory === "all" || r.category === filterCategory) &&
      (filterPriority === "all" || r.priority === filterPriority) &&
      (r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.description.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) => {
      const dateA = new Date(a.dueDate);
      const dateB = new Date(b.dueDate);
      return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
    });

  // Pagination logic
  const totalPages = Math.ceil(filteredReminders.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredReminders.slice(indexOfFirstItem, indexOfLastItem);

  const stats = {
    total: reminders.length,
    pending: reminders.filter((r) => r.status === "pending").length,
    highPriority: reminders.filter((r) => r.priority === "high" && r.status === "pending").length,
  };

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col md="4">
          <Card className="border-0 shadow-sm mb-3">
            <CardBody className="d-flex align-items-center">
              <div className="rounded-circle bg-light p-3 mr-3">
                <List size={24} color="#ff8c00" />
              </div>
              <div>
                <h6 className="text-muted mb-0 small uppercase font-weight-bold">Total</h6>
                <h3 className="mb-0 font-weight-bold">{stats.total}</h3>
              </div>
            </CardBody>
          </Card>
        </Col>
        <Col md="4">
          <Card className="border-0 shadow-sm mb-3">
            <CardBody className="d-flex align-items-center">
              <div className="rounded-circle bg-light p-3 mr-3">
                <CheckCircle size={24} color="#2dce89" />
              </div>
              <div>
                <h6 className="text-muted mb-0 small uppercase font-weight-bold">Pending</h6>
                <h3 className="mb-0 font-weight-bold">{stats.pending}</h3>
              </div>
            </CardBody>
          </Card>
        </Col>
        <Col md="4">
          <Card className="border-0 shadow-sm mb-3">
            <CardBody className="d-flex align-items-center">
              <div className="rounded-circle bg-light p-3 mr-3">
                <AlertCircle size={24} color="#f5365c" />
              </div>
              <div>
                <h6 className="text-muted mb-0 small uppercase font-weight-bold">High Priority</h6>
                <h3 className="mb-0 font-weight-bold">{stats.highPriority}</h3>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col lg="4" md="12">
          <ReminderForm editData={editReminder} onCancelEdit={onCancelEdit} />
        </Col>

        <Col lg="8" md="12">
          <Card className="border-0 shadow-sm mb-4">
            <CardBody className="p-3">
              <Row>
                <Col md="12" className="mb-2">
                  <InputGroup className="input-group-alternative border rounded overflow-hidden">
                    <InputGroupText className="bg-transparent border-0 pr-0">
                      <Search size={16} className="text-muted" />
                    </InputGroupText>
                    <Input
                      placeholder="Search reminders..."
                      className="border-0 shadow-none"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </InputGroup>
                </Col>
                <Col md="4" className="mb-2">
                  <InputGroup className="input-group-alternative border rounded overflow-hidden">
                    <InputGroupText className="bg-transparent border-0 pr-0">
                      <Filter size={16} className="text-muted" />
                    </InputGroupText>
                    <Input
                      type="select"
                      className="border-0 shadow-none"
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                    >
                      <option value="all">All Categories</option>
                      {CATEGORY_GROUPS.map(group => (
                        <optgroup key={group.label} label={group.label}>
                          {group.options.map(opt => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </optgroup>
                      ))}
                    </Input>
                  </InputGroup>
                </Col>
                <Col md="4" className="mb-2">
                  <InputGroup className="input-group-alternative border rounded overflow-hidden">
                    <InputGroupText className="bg-transparent border-0 pr-0">
                      <AlertCircle size={16} className="text-muted" />
                    </InputGroupText>
                    <Input
                      type="select"
                      className="border-0 shadow-none"
                      value={filterPriority}
                      onChange={(e) => setFilterPriority(e.target.value)}
                    >
                      <option value="all">All Priorities</option>
                      <option value="high">High Priority</option>
                      <option value="medium">Medium Priority</option>
                      <option value="low">Low Priority</option>
                    </Input>
                  </InputGroup>
                </Col>
                <Col md="4" className="mb-2">
                  <InputGroup className="input-group-alternative border rounded overflow-hidden">
                    <InputGroupText className="bg-transparent border-0 pr-0">
                      <ArrowUpDown size={16} className="text-muted" />
                    </InputGroupText>
                    <Input
                      type="select"
                      className="border-0 shadow-none"
                      value={sortOrder}
                      onChange={(e) => setSortOrder(e.target.value)}
                    >
                      <option value="asc">Oldest First</option>
                      <option value="desc">Newest First</option>
                    </Input>
                  </InputGroup>
                </Col>
              </Row>
            </CardBody>
          </Card>

          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="m-0 font-weight-bold">Your Reminders</h4>
            <span className="small text-muted">{filteredReminders.length} items found</span>
          </div>

          {isLoading ? (
            <div className="text-center py-5">
              <Spinner color="warning" />
            </div>
          ) : currentItems.length > 0 ? (
            <>
              {currentItems.map((reminder) => (
                <ReminderCard
                  key={reminder._id}
                  reminder={reminder}
                  onDelete={onDelete}
                  onStatusChange={onStatusChange}
                  onEdit={onEdit}
                />
              ))}

              {totalPages > 1 && (
                <Pagination className="justify-content-center mt-4">
                  <PaginationItem disabled={currentPage === 1}>
                    <PaginationLink previous onClick={() => setCurrentPage(p => p - 1)}>
                      <ChevronLeft size={16} />
                    </PaginationLink>
                  </PaginationItem>
                  {[...Array(totalPages)].map((_, i) => (
                    <PaginationItem active={currentPage === i + 1} key={i}>
                      <PaginationLink onClick={() => setCurrentPage(i + 1)}>
                        {i + 1}
                      </PaginationLink>
                    </PaginationItem>
                  ))}
                  <PaginationItem disabled={currentPage === totalPages}>
                    <PaginationLink next onClick={() => setCurrentPage(p => p + 1)}>
                      <ChevronRight size={16} />
                    </PaginationLink>
                  </PaginationItem>
                </Pagination>
              )}
            </>
          ) : (
            <div className="text-center py-5 bg-white rounded shadow-sm">
              <div className="mb-3">🔭</div>
              <p className="text-muted mb-0">No matching reminders found.</p>
              {searchTerm && (
                <Button color="link" className="text-orange p-0 small" onClick={() => setSearchTerm("")}>
                  Clear Search
                </Button>
              )}
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
