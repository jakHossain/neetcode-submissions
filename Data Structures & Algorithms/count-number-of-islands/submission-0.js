class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid) {
        const directions = [
            [-1,0],
            [1,0],
            [0,-1],
            [0,1],
        ]

        const ROWS = grid.length;
        const COLS = grid[0].length;

        let islands = 0;

        function dfs(x, y, fromLand) {

            if (x < 0 || y < 0 || x >= COLS || y >= ROWS) {
                //out of bounds
                return;
            }

            const cell = grid[y][x];

            if (cell === "0" || cell === "") {
                return;
            }

            const newLand = cell === "1" && !fromLand;
            if (newLand) {
                islands++;
            }

            //mark visited
            grid[y][x] = ""; 

            for (const [xMod, yMod] of directions) {
                dfs(x+ xMod, y + yMod, fromLand || newLand);
            }

        }

        for (let coord = 0; coord < ROWS * COLS; coord++) {
            const y = Math.floor(coord / COLS);
            const x = coord % COLS;
            dfs(x, y, false);
        }

        return islands;
    }
}
