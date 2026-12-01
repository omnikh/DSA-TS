"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function maxProfit(prices) {
    let min = Number.MAX_SAFE_INTEGER;
    let max = Number.MIN_SAFE_INTEGER;
    for (let i = 0; i < prices.length - 1; i++) {
        min = Math.min(min, prices[i] ?? 0);
        max = Math.max(max, prices[i + 1] ?? 0);
    }
    if (max - min > 0) {
        return max - min;
    }
    else {
        return 0;
    }
}
;
console.log(maxProfit([7, 1, 5, 3, 6, 4]));
//# sourceMappingURL=MaxProfit.js.map