import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class DisplayServlet extends HttpServlet {

    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

		response.setContentType("text/html");
        PrintWriter out = response.getWriter();

        String name = request.getParameter("name");
        String email = request.getParameter("email");
	String rollno = request.getParameter("rollno");
        String course = request.getParameter("course");
        String branch = request.getParameter("branch");
        String year = request.getParameter("year");

        out.println("<html><body>");
        out.println("<h2>User Details</h2>");

        out.println("<table border='1'>");
        out.println("<tr><th>Field</th><th>Value</th></tr>");

        out.println("<tr><td>Name</td><td>" + name + "</td></tr>");
        out.println("<tr><td>Email</td><td>" + email + "</td></tr>");
	out.println("<tr><td>Roll Number</td><td>" + rollno + "</td></tr>");
        out.println("<tr><td>Course</td><td>" + course + "</td></tr>");
        out.println("<tr><td>Branch</td><td>" + branch + "</td></tr>");
        out.println("<tr><td>Year</td><td>" + year + "</td></tr>");

        out.println("</table>");

        out.println("</body></html>");
    }
}