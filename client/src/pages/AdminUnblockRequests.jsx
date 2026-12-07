import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { logout as clearAuth } from "../store/authSlice/authSlice";
import { logout } from "../api/auth/authApi";
import {
  getPendingUnblockRequests,
  reviewUnblockRequest,
} from "../api/unblockRequestApi";

const AdminUnblockRequests = () => {
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [actionId, setActionId] = useState(null);

  useEffect(() => {
    const loadRequests = async () => {
      try {
        const response = await getPendingUnblockRequests();
        setRequests(response.requests || []);
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Unable to load unblock requests.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    loadRequests();
  }, []);

  const handleLogout = async () => {
    await logout().catch(() => undefined);
    dispatch(clearAuth());
    navigate("/login", { replace: true });
  };

  const handleReviewRequest = async (request, approved) => {
    setActionId(request.id);

    try {
      await reviewUnblockRequest(request.id, approved);
      setRequests((currentRequests) =>
        currentRequests.filter(
          (currentRequest) => currentRequest.id !== request.id,
        ),
      );
      setSelectedRequest(null);
      toast.success(
        approved
          ? "Request approved and account unblocked."
          : "Unblock request dismissed.",
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to review unblock request.",
      );
    } finally {
      setActionId(null);
    }
  };

  return (
    <main className="min-h-screen bg-[#edf2f5] text-[#12263a] lg:flex">
      <aside className="w-full shrink-0 border-b border-[#c8d4dc] bg-[#12263a] text-white lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:border-b-0 lg:border-r lg:border-[#29465a]">
        <div className="flex h-full flex-col px-5 py-5 lg:px-6 lg:py-7">
          <Link to="/" className="flex items-center gap-3 text-lg font-bold">
            <span className="grid h-8 w-8 place-items-center rounded bg-[#ef6f61] text-sm">
              S/
            </span>
            StudyZen
          </Link>

          <div className="mt-12">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[.18em] text-[#9db8c6]">
              Administration
            </p>
            <Link
              to="/dashboard"
              className="block rounded px-3 py-3 text-sm font-bold text-[#c8dce6] transition hover:bg-[#1d4964] hover:text-white"
            >
              <span className="mr-3 text-[#ffd0a6]">▦</span>
              Overview
            </Link>
            <Link
              to="/admin/users"
              className="mt-2 block rounded px-3 py-3 text-sm font-bold text-[#c8dce6] transition hover:bg-[#1d4964] hover:text-white"
            >
              <span className="mr-3 text-[#ffd0a6]">◎</span>
              Users
            </Link>
            <div className="mt-2 rounded bg-[#1d4964] px-3 py-3 text-sm font-bold">
              <span className="mr-3 text-[#ffd0a6]">◷</span>
              Unblock requests
            </div>
          </div>

          <div className="mt-auto border-t border-[#29465a] pt-5">
            <p className="mb-1 truncate text-xs font-semibold text-white">
              {user?.fullname || "System Admin"}
            </p>
            <p className="mb-4 text-[10px] uppercase tracking-wider text-[#9db8c6]">
              Administrator
            </p>
            <button
              type="button"
              onClick={handleLogout}
              className="text-xs font-bold text-[#c8dce6] transition hover:text-white"
            >
              Log out ↗
            </button>
          </div>
        </div>
      </aside>

      <div className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-12 lg:py-10">
        <div className="mx-auto max-w-7xl">
          <header className="border-b border-[#c8d4dc] pb-8">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[.22em] text-[#ef6f61]">
              Account access
            </p>
            <h1 className="font-serif text-4xl font-normal tracking-[-.04em] text-[#12263a] sm:text-5xl">
              Unblock requests
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#557080]">
              Review reasons submitted by blocked users and decide whether to
              restore account access.
            </p>
          </header>

          <section className="mt-8 border border-[#c8d4dc] bg-white p-6 shadow-[0_18px_45px_rgba(38,66,84,0.06)] sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#e1e8ec] pb-5">
              <h2 className="text-2xl font-bold text-[#12263a]">
                Pending requests
              </h2>
              {!isLoading && (
                <span className="rounded-full bg-[#fff0ed] px-3 py-1 text-xs font-bold text-[#c65045]">
                  {requests.length} pending
                </span>
              )}
            </div>

            {isLoading ? (
              <p className="mt-6 text-sm text-[#7892a1]">
                Loading unblock requests...
              </p>
            ) : requests.length === 0 ? (
              <p className="mt-6 text-sm text-[#7892a1]">
                No pending unblock requests.
              </p>
            ) : (
              <div className="mt-6 grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
                <div className="divide-y divide-[#e1e8ec]">
                  {requests.map((request) => (
                    <button
                      key={request.id}
                      type="button"
                      aria-pressed={selectedRequest?.id === request.id}
                      onClick={() => setSelectedRequest(request)}
                      className={`block w-full px-3 py-4 text-left transition first:pt-0 hover:bg-[#f5f8fa] ${
                        selectedRequest?.id === request.id
                          ? "bg-[#edf2f5]"
                          : ""
                      }`}
                    >
                      <span className="block truncate text-sm font-bold text-[#12263a]">
                        {request.email}
                      </span>
                      <span className="mt-1 block text-xs text-[#7892a1]">
                        Submitted {new Date(request.createdAt).toLocaleString()}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="border border-[#e1e8ec] bg-[#f8fafb] p-5 sm:p-6">
                  {selectedRequest ? (
                    <>
                      <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#7892a1]">
                        Request reason
                      </p>
                      <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-[#29465a]">
                        {selectedRequest.message}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <button
                          type="button"
                          disabled={actionId === selectedRequest.id}
                          onClick={() =>
                            handleReviewRequest(selectedRequest, true)
                          }
                          className="bg-[#287277] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#205e62] disabled:cursor-wait disabled:opacity-50"
                        >
                          {actionId === selectedRequest.id
                            ? "Working..."
                            : "Approve & unblock"}
                        </button>
                        <button
                          type="button"
                          disabled={actionId === selectedRequest.id}
                          onClick={() =>
                            handleReviewRequest(selectedRequest, false)
                          }
                          className="border border-[#c8d4dc] px-4 py-2.5 text-xs font-bold text-[#557080] transition hover:bg-white disabled:cursor-wait disabled:opacity-50"
                        >
                          Dismiss request
                        </button>
                      </div>
                    </>
                  ) : (
                    <p className="text-sm text-[#7892a1]">
                      Select a request to review its reason and choose an
                      action.
                    </p>
                  )}
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};

export default AdminUnblockRequests;
