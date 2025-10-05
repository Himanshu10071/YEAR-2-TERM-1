import java.util.*;

public class B_Game_with_Doors {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int t = sc.nextInt();
        while(t-- > 0){
            int a = sc.nextInt();
            int b = sc.nextInt();
            int c = sc.nextInt();
            int d = sc.nextInt();

            if(b < c || b == c) System.out.println(1);
            else if(a == c && d == b) System.out.println(b-a);
            else if(a<c && c<b && b<d) System.out.println(b-2);
            else if(a<c && d<b) System.out.println(d-c+2);
            else if(c<a && b<d) System.out.println(b-a+2);
            else {
                if(b-a < d-c) System.out.println(b-a+1);
                else System.out.println(d-c+1);
            }

        }
    }
}