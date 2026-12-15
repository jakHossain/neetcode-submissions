class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board, word) {
        const ROWS = board.length;
        const COLS = board[0].length;

        const directions = [
            [1,0],
            [0,-1],
            [0,1],
            [-1,0],
        ]

        function dfs(r,c,i) {
            if (i === word.length) return true;

            if (r < 0 || c < 0 || r >= ROWS || r >= COLS) {
                return false; // out of board/domain
            }

            const next = word[i];
            if (board[r][c] === "" || board[r][c] !== next) {
                return false;
            }
            board[r][c] = "";
            const foundNextNext = directions.some(([dR, dC]) => dfs(r + dR, c + dC, i+1));
            board[r][c] = next;
            return foundNextNext;

        }

        for (let coord = 0; coord < ROWS * COLS; coord++) {
            const r = Math.floor((coord) / COLS);
            const c = coord % COLS;
            if (dfs(r,c,0)) return true;
        }
        // for (let r = 0; r < ROWS; r++) {
        //     for (let c = 0; c < COLS; c++ ) {
        //     if (dfs(r,c,0)) return true;
        //     }
        // }

        return false;
    }
}
