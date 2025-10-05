import java.util.*;

public class C_Make_it_Equal {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int t = sc.nextInt();
        while(t-- > 0){
            int n = sc.nextInt();
            int k = sc.nextInt();

            int[] A = new int[n];
            for(int i = 0;i<n;i++){
                A[i] = sc.nextInt()%k;
            }

            int[] B = new int[n];
            for(int i = 0;i<n;i++){
                B[i] = sc.nextInt()%k;
            }

            int count = 0;
            for(int i = 0; i<n; i++){
                if(set.contains(A[i])){
                    count++;
                    set.remove(A[i]);
                }
                else if(set.contains(k-A[i])){
                    count++;
                    set.remove(k-A[i]);
                }  
            }
            if(count == n) System.out.println("YES");
            else System.out.println("NO");
        }
    }
}