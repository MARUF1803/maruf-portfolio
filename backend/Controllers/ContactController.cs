using Microsoft.AspNetCore.Mvc;
using PortfolioAPI.Models;

namespace PortfolioAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ContactController : ControllerBase
    {
        [HttpPost]
        public IActionResult SendMessage([FromBody] ContactMessage msg)
        {
            // In a real project, we would save this to the SQL Database
            // For now, we simulate a successful submission
            return Ok(new { status = "Success", message = "Message received! Maruf will get back to you soon." });
        }
    }
}
