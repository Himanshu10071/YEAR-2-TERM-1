import java.util.*;

public class A_Cut_the_Array {

    static int sum(int[] A, int start, int end) {
        int total = 0;
        for (int i = start; i <= end; i++) {
            total += A[i];
        }
        return total;
    }

    static int[] solve(int[] A){
        int n = A.length;
            for(int i = 0; i<n; i++){
                for(int j = i+1; j<n; j++){
                    if((sum(A,0, i) == sum(A, i+1, j) && sum(A, j+1, n-1) == sum(A, i+1, j))) return new int[] {i+1, j+1};
                    else if(sum(A,0, i) + sum(A, j+1, n-1) + sum(A, i+1, j) == 3) return new int[] {i+1, j+1};
                }
            }
            return new int[] {0, 0};
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = sc.nextInt();
        while (t-- > 0) {
            int n = sc.nextInt();
            int[] A = new int[n];
            for (int i = 0; i < n; i++) {
                A[i] = sc.nextInt();
            }
            
            int[] res = solve(A);
            for(int i : res) System.out.print(i + " ");
            System.out.println();
        }
    }
}