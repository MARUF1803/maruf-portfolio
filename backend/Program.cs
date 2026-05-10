using Microsoft.EntityFrameworkCore;
using PortfolioAPI.Data;
using PortfolioAPI.Models;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddOpenApi();

// Add DbContext
builder.Services.AddDbContext<PortfolioDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")));

// Add CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend",
        policy =>
        {
            policy.WithOrigins("http://localhost:5173", "http://localhost:5174")
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseCors("AllowFrontend");

// Endpoints

// 1. Submit Contact Message
app.MapPost("/api/contact", async (ContactMessage message, PortfolioDbContext db) =>
{
    message.SentAt = DateTime.UtcNow;
    db.ContactMessages.Add(message);
    await db.SaveChangesAsync();
    return Results.Ok(new { success = true, message = "Contact message saved successfully." });
})
.WithName("SubmitContact");

// 2. Get Master Details
app.MapGet("/api/masterdetails", async (PortfolioDbContext db) =>
{
    var details = await db.MasterDetails.Where(m => m.IsActive).ToListAsync();
    return Results.Ok(details);
})
.WithName("GetMasterDetails");

app.Run();
