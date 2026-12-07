import UnblockRequest from "../model/unblockRequest.js";

export const findPendingByUserId = async (userId) => {
  return UnblockRequest.findOne({
    where: { userId, status: "pending" },
  });
};

export const findRequestById = async (id, transaction) => {
  return UnblockRequest.findByPk(id, {
    transaction,
    lock: transaction.LOCK.UPDATE,
  });
};

export const createRequest = async (requestData) => {
  return UnblockRequest.create(requestData);
};

export const findAllRequests = async () => {
  return UnblockRequest.findAll({
    where: { status: "pending" },
    order: [["createdAt", "DESC"]],
  });
};

export const updateRequest = async (request, updates, transaction) => {
  return request.update(updates, { transaction });
};

export const markPendingRequestsReviewedByUserId = async (
  userId,
  transaction,
) => {
  return UnblockRequest.update(
    { status: "reviewed" },
    {
      where: { userId, status: "pending" },
      transaction,
    },
  );
};
