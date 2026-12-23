namespace AIReactPeopleBackend.Web;

public class Program
{
    public static void Main(string[] args)
    {
        var builder = WebApplication.CreateBuilder(args);
        builder.Configuration.AddJsonFile("appsettings.local.json", optional: true)
            .AddEnvironmentVariables();

        builder.Services.AddControllersWithViews();

        var app = builder.Build();

        if (!app.Environment.IsDevelopment())
        {
            app.UseHsts();
        }

        //app.UseHttpsRedirection();
        app.UseStaticFiles();
        if (app.Environment.IsDevelopment() && !app.Configuration.GetValue<bool>("DisableSpaDevServer"))
        {
            var psi = new System.Diagnostics.ProcessStartInfo
            {
                FileName = OperatingSystem.IsWindows() ? "cmd.exe" : "npm",
                Arguments = OperatingSystem.IsWindows() ? "/c npm run dev" : "run dev",
                WorkingDirectory = Path.Combine(app.Environment.ContentRootPath, "ClientApp"),
                UseShellExecute = false,
                CreateNoWindow = true
            };
        
            var spaProcess = System.Diagnostics.Process.Start(psi);
            app.Lifetime.ApplicationStopping.Register(() =>
            {
                if (spaProcess is { HasExited: false })
                {
                    spaProcess.Kill(true);
                }
            });
        }
        app.UseRouting();

        if (app.Environment.IsDevelopment() && !app.Configuration.GetValue<bool>("DisableSpaDevServer"))
        {
            app.MapGet("/", () => Results.Redirect("http://localhost:3000"));
        }


        app.MapControllerRoute(
            name: "default",
            pattern: "{controller}/{action=Index}/{id?}");

        app.MapFallbackToFile("index.html");

        app.Run();
    }
}
