class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board, word) {
        const ROWS = board.length;
        const COLS = board[0].length;

        const direction = [[0,1],[1,0],[-1,0],[0,-1]];
        function dfs(r, c, i) {
            if (i === word.length) return true; //finished word

            if (r < 0 || c < 0 || r >= ROWS || c >= COLS) {
                return false; //out of bound
            }

            const charToEval = board[r][c];
            if (charToEval === "" || charToEval !== word[i]) {
                return false;
            }

            board[r][c] = "";
            //builds paths until either complete from current r,c or ends from exit conditions above
            const hasNext = direction.some(([xMod, yMod]) => dfs(
                r + yMod,
                c + xMod,
                i+1));
            board[r][c] = charToEval;
            return hasNext;
        }

        for (let pos = 0; pos < ROWS * COLS; pos++) {
            const r = Math.floor(pos/COLS);
            const c = pos % COLS;
            if (dfs(r,c,0)) {
                return true;
            }
        }

        return false;
    }
}
