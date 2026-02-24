import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpExchange;
import java.io.*;
import java.net.InetSocketAddress;

public class CadServer {
    public static void main(String[] args) throws Exception {
        // Start server on port 8080
        HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);
        
        server.createContext("/calculate", (exchange) -> {
            // Set CORS headers so the browser allows the connection
            exchange.getResponseHeaders().add("Access-Control-Allow-Origin", "*");
            exchange.getResponseHeaders().add("Access-Control-Allow-Methods", "POST, OPTIONS");
            exchange.getResponseHeaders().add("Access-Control-Allow-Headers", "Content-Type");

            if (exchange.getRequestMethod().equalsIgnoreCase("OPTIONS")) {
                exchange.sendResponseHeaders(204, -1);
                return;
            }

            // Simple Logic: Read dimensions and calculate volume
            // In a real app, we'd use a JSON parser like Jackson or GSON
            InputStream is = exchange.getRequestBody();
            String body = new BufferedReader(new InputStreamReader(is)).readLine();
            
            // Dummy calculation for demonstration
            double volume = Math.random() * 100; 

            String response = "{\"volume\": " + String.format("%.2f", volume) + "}";
            exchange.getResponseHeaders().set("Content-Type", "application/json");
            exchange.sendResponseHeaders(200, response.length());
            OutputStream os = exchange.getResponseBody();
            os.write(response.getBytes());
            os.close();
        });

        System.out.println("Java CAD Server started on http://localhost:8080");
        server.start();
    }
}