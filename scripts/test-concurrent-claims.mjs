const promotionId = "baaddcbd-41c6-49d1-86a1-c959a34fd41f";
const api = "http://localhost:3010/api/v1";
const runId = crypto.randomUUID();

const requests = Array.from({ length: 20 }, (_, i) => {
  return fetch(`${api}/promotions/${promotionId}/claim`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      customerRef: `INTEGRITY-CONCURRENCY-${runId}-${i + 1}`
    })
  }).then(async response => {
    const data = await response.json();
    return {
      request: i + 1,
      httpStatus: response.status,
      success: response.ok,
      recovered: data.recovered ?? false,
      code: data.coupon?.code ?? null,
      message: data.message ?? data.error ?? null
    };
  });
});

const results = await Promise.all(requests);

console.log("\n=== CONCURRENT CLAIM TEST ===");
console.log(JSON.stringify({
  runId,
  totalRequests: results.length,
  success: results.filter(x => x.success).length,
  failed: results.filter(x => !x.success).length,
  coupons: results.filter(x => x.success).map(x => x.code),
  failures: results.filter(x => !x.success),
  results
}, null, 2));
