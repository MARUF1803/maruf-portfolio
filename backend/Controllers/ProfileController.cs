using Microsoft.AspNetCore.Mvc;

namespace PortfolioAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProfileController : ControllerBase
    {
        [HttpGet]
        public IActionResult GetProfile()
        {
            var profile = new
            {
                FullName = "Maruf Hossain",
                Title = "Full Stack .NET 10 Developer",
                Bio = "Full Stack Developer with a Pharmaceutical core. Specializing in high-performance cross-platform applications.",
                Experience = new[]
                {
                    new { Company = "Beximco Pharma", Role = "Ex-QC Specialist", Description = "Rigorous Quality Control logic from Beximco." },
                    new { Company = "Jupiter IT", Role = "IsDB-BISEW Scholar", Description = "788-hour mastery in ASP.NET & modern Frontend." }
                },
                Projects = new[]
                {
                    new { 
                        Name = "MediLogicPro", 
                        Type = "Hybrid ERP", 
                        Features = new[] { "FIFO Batch Logic", "Supplier Due Engine", "Repository Pattern" },
                        TechStack = new[] { ".NET 10", "Angular 19", "React", "SQL Server" }
                    }
                }
            };
            return Ok(profile);
        }
    }
}
