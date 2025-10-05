import java.util.*;

public class Graph {


    static int[] dijkstra(HashMap<Character, ArrayList<Character>> graph, char start){
        PriorityQueue<Edge> pq = new PriorityQueue<>((a,b) -> a.distance - b.distance);
        HashSet<Character> set = new HashSet<>();
        set.add(start);
        pq.add(new Edge(start, 0));

        // while(!pq.isEmpty()){
        //     Edge top = pq.poll();
            

        // }



        return new int[] {};
    }


    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        

        HashMap<Character, ArrayList<Edge>> graph = new HashMap<>();

        graph.put('A', new ArrayList<>(Arrays.asList(new Edge('B', 5), new Edge('C', 2), new Edge('D', 10))));
        graph.put('B', new ArrayList<>(Arrays.asList(new Edge('A', 5), new Edge('C', 6), new Edge('F', 3))));
        graph.put('C', new ArrayList<>(Arrays.asList(new Edge('A', 2), new Edge('B', 6), new Edge('D', 2), new Edge('E', 4))));
        graph.put('D', new ArrayList<>(Arrays.asList(new Edge('A', 10), new Edge('C', 2), new Edge('E', 8))));
        graph.put('E', new ArrayList<>(Arrays.asList(new Edge('D', 8), new Edge('C', 4), new Edge('F', 4))));
        graph.put('F', new ArrayList<>(Arrays.asList(new Edge('B', 3), new Edge('E', 4), new Edge('G', 6))));
        graph.put('G', new ArrayList<>(Arrays.asList(new Edge('F', 6), new Edge('E', 1))));

    }
}
