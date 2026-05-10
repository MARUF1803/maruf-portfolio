using Microsoft.AspNetCore.Mvc;
using PortfolioAPI.Models;

namespace PortfolioAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BlogController : ControllerBase
    {
        [HttpGet]
        public IActionResult GetBlogs()
        {
            var blogs = new List<BlogPost>
            {
                new BlogPost { 
                    Id = 1, 
                    Title = "FIFO Logic in Pharma ERP", 
                    Summary = "How I implemented First-In-First-Out batch tracking using .NET 10.", 
                    Category = "Technical", 
                    PublishedDate = DateTime.Now.AddDays(-10) 
                },
                new BlogPost { 
                    Id = 2, 
                    Title = "Transitioning from QC to Dev", 
                    Summary = "My journey from Beximco Pharma Quality Control to Full Stack Engineering.", 
                    Category = "Personal", 
                    PublishedDate = DateTime.Now.AddDays(-5) 
                }
            };
            return Ok(blogs);
        }
    }
}
