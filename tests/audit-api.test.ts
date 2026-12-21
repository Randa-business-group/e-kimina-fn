import { strict as assert } from "node:assert";
import { describe, it, mock } from "node:test";
import { apiClient } from "@/lib/api/api-client";
import { fetchAudit } from "@/lib/api/admin-api";
import { ApiError } from "@/lib/query/query-client";

describe("group audit API", () => {
  it("requests the group-scoped route and preserves the paginated response", async (context) => {
    const response = {
      page: 2,
      pageSize: 50,
      total: 51,
      totalPages: 2,
      items: [{ id: "audit-1", action: "deposit.confirm", actorName: "Jean Bosco" }],
    };
    const request = mock.method(apiClient, "get", async () => response);
    context.after(() => request.mock.restore());

    const result = await fetchAudit("group/one", { page: 2, pageSize: 50 });

    assert.equal(request.mock.callCount(), 1);
    assert.equal(request.mock.calls[0].arguments[0], "/groups/group%2Fone/audit-log?page=2&pageSize=50");
    assert.deepEqual(result, response);
  });

  it("preserves group access errors without falling back to platform audit logs", async (context) => {
    const forbidden = new ApiError(403, "Not a group leader", null);
    const request = mock.method(apiClient, "get", async () => { throw forbidden; });
    context.after(() => request.mock.restore());

    await assert.rejects(fetchAudit("group-one", { page: 1, pageSize: 50 }), (error) => error === forbidden);
    assert.equal(request.mock.callCount(), 1);
    assert.equal(request.mock.calls[0].arguments[0], "/groups/group-one/audit-log?page=1&pageSize=50");
  });
});
