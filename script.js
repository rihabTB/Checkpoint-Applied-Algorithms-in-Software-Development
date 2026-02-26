//graph definition
const graph = {
    'A': { 'B': 4, 'C': 2 },
    'B': { 'A': 4, 'C': 5, 'D': 10 },
    'C': { 'A': 2, 'B': 5, 'D': 3 },
    'D': { 'B': 10, 'C': 3 }
};

//Dijkstra function
function dijkstra(graph, start) {
    const distances = {};
    const visited = {};
    const vertices = Object.keys(graph);

    vertices.forEach(v => {
        distances[v] = Infinity;
        visited[v] = false;
    });
    distances[start] = 0;

    while (true) {
        let closest = null;
        let minDistance = Infinity;

        for (let v of vertices) {
            if (!visited[v] && distances[v] < minDistance) {
                minDistance = distances[v];
                closest = v;
            }
        }

        if (closest === null) break;

        visited[closest] = true;

        const neighbors = graph[closest];
        for (let neighbor in neighbors) {
            if (!visited[neighbor]) {
                const newDist = distances[closest] + neighbors[neighbor];
                if (newDist < distances[neighbor]) {
                    distances[neighbor] = newDist;
                }
            }
        }
    }

    return distances;
}

//DOM elements
const startNodeInput = document.getElementById('startNode');
const runBtn = document.getElementById('runBtn');
const outputDiv = document.getElementById('output');

//button click event
runBtn.addEventListener('click', () => {
    const startNode = startNodeInput.value.toUpperCase();

    if (!graph[startNode]) {
        outputDiv.innerHTML = `<p style="color:red;">Invalid start node!</p>`;
        return;
    }

    const distances = dijkstra(graph, startNode);

    let html = `<h3>Shortest distances from node ${startNode}:</h3><ul>`;
    for (let node in distances) {
        html += `<li>${node} : ${distances[node]}</li>`;
    }
    html += `</ul>`;

    outputDiv.innerHTML = html;
});