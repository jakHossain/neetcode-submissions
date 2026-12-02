class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {

        let maxProfit = 0;
        let boughtPrice = null;

        let l = null; // track bought day index
        let r = 0; // track current day price

        let lowestPrice = Infinity;

        while (r < prices.length) {
            if (prices[r] < lowestPrice) {
                l = r;
                lowestPrice = prices[r];
            } else if (prices[r] > lowestPrice) {
                //only update max profit if profit higher
                maxProfit = Math.max(prices[r] - lowestPrice, maxProfit);
                //track last "future" highest price ind to beat next
            }
            r++;
        }

        return maxProfit;
    }
}
