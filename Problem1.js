var numIslands = function(grid) {
    if (!grid || grid.length === 0) return 0;

    let rows = grid.length;
    let cols = grid[0].length;
    let count = 0;

    function islandFinder(r, c) {
        // boundary check & water check
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] === "0") {
            return;
        }


        grid[r][c] = "0";


        islandFinder(r + 1, c);
        islandFinder(r - 1, c);
        islandFinder(r, c + 1);
        islandFinder(r, c - 1);
    }

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === "1") {
                count++;    // new island found
                islandFinder(r, c);  // sink the entire island
            }
        }
    }

    return count;
};
