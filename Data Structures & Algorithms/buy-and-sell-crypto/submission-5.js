class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {

        let lowestBuyPrice = Infinity;
        let highestBuyPrice = -Infinity;
        let maxProfit = 0;

        for (const p of prices) {
            if (p < lowestBuyPrice) {
                lowestBuyPrice = p;
                highestBuyPrice = p; //new price ceil
            } else if (p > highestBuyPrice) {
                highestBuyPrice = p;
                maxProfit = Math.max(maxProfit, highestBuyPrice - lowestBuyPrice);
            }
        }

        return maxProfit;
    }
}
