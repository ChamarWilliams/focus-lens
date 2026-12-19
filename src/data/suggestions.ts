// Built-in suggestion lists for the search-as-you-type fields. Schools are invented.
import type { Proficiency } from '../types/profile'

export const SKILL_SUGGESTIONS = [
  'Agile', 'Airflow', 'Algorithms', 'Android', 'Angular', 'Apache Spark', 'AWS', 'Azure', 'Bash', 'BigQuery',
  'C', 'C#', 'C++', 'CI/CD', 'Communication', 'Computer vision', 'CSS', 'Data analysis', 'Data modeling',
  'Data structures', 'Data visualization', 'dbt', 'Deep learning', 'Django', 'Docker', 'Excel', 'FastAPI',
  'Figma', 'Flask', 'Git', 'GitHub Actions', 'Go', 'Google Cloud', 'GraphQL', 'Hadoop', 'HTML', 'Java',
  'JavaScript', 'Jupyter', 'Kafka', 'Kotlin', 'Kubernetes', 'Leadership', 'Linux', 'Looker', 'Machine learning',
  'Matplotlib', 'MongoDB', 'MySQL', 'Natural language processing', 'Next.js', 'Node.js', 'NumPy', 'pandas',
  'PostgreSQL', 'Power BI', 'Problem solving', 'Project management', 'Public speaking', 'PyTorch', 'Python', 'R',
  'React', 'Redis', 'REST APIs', 'Ruby', 'Rust', 'scikit-learn', 'Snowflake', 'Spring Boot', 'SQL', 'Statistics',
  'Swift', 'Tableau', 'TensorFlow', 'Terraform', 'Technical writing', 'TypeScript', 'Unit testing', 'Vue.js',
]

export const ROLE_SUGGESTIONS = [
  'Analytics Engineer Intern', 'Backend Engineer Intern', 'Business Analyst Intern', 'Cloud Engineer Intern',
  'Data Analyst Intern', 'Data Engineer Intern', 'Data Scientist Intern', 'DevOps Engineer Intern',
  'Frontend Engineer Intern', 'Full Stack Engineer Intern', 'Machine Learning Intern', 'Mobile Engineer Intern',
  'Product Manager Intern', 'Quantitative Analyst Intern', 'Research Assistant', 'Security Engineer Intern',
  'Site Reliability Engineer Intern', 'Software Engineer Intern', 'UX Designer Intern',
]

export const INDUSTRY_SUGGESTIONS = [
  'Aerospace', 'Analytics & Data', 'Biotech', 'Clean Energy', 'Consulting', 'Cybersecurity', 'E-commerce',
  'Education', 'Financial Services', 'Gaming', 'Government', 'Healthcare', 'Hardware', 'Internet & Software',
  'Logistics', 'Media & Entertainment', 'Nonprofit', 'Research', 'Retail', 'Telecommunications',
]

export const LOCATION_SUGGESTIONS = [
  'Atlanta, GA', 'Austin, TX', 'Boston, MA', 'Chicago, IL', 'Denver, CO', 'Los Angeles, CA', 'New York, NY',
  'Philadelphia, PA', 'Portland, OR', 'Remote', 'San Diego, CA', 'San Francisco, CA', 'Seattle, WA',
  'Tacoma, WA', 'Washington, DC',
]

export const JOB_TYPES = ['Full-time', 'Part-time', 'Internship', 'On-campus job', 'Networking']

export const SCHOOL_SUGGESTIONS = [
  'Ashford Valley College', 'Bayline Institute of Technology', 'Cedar Plains University', 'Harlow Point College',
  'Lakemont State University', 'Northgate University', 'Puget Bay Community College', 'Ridgecrest State University',
  'Summit Ridge Community College', 'Westbrook Polytechnic',
]

export const EDUCATION_LEVELS = [
  'High school',
  'Certificate',
  'Associate’s',
  'Bachelor’s',
  'Master’s',
  'Doctorate',
]

export const AREA_SUGGESTIONS = [
  'Applied Mathematics', 'Business Analytics', 'Computer Engineering', 'Computer Science', 'Data Science',
  'Economics', 'Electrical Engineering', 'Information Systems', 'Mathematics', 'Physics', 'Statistics',
]

export const COURSE_SUGGESTIONS = [
  'Algorithms', 'Artificial Intelligence', 'Computer Architecture', 'Computer Networks', 'Data Structures',
  'Database Systems', 'Discrete Mathematics', 'Intro to Programming in Python', 'Linear Algebra',
  'Machine Learning', 'Operating Systems', 'Probability and Statistics', 'Software Engineering', 'Web Development',
]

export const EMPLOYMENT_TYPES = ['Full-time', 'Part-time', 'Internship', 'Contract', 'Volunteer']

export const LANGUAGE_SUGGESTIONS = [
  'Arabic', 'Bengali', 'Cantonese', 'English', 'French', 'German', 'Hindi', 'Italian', 'Japanese', 'Korean',
  'Mandarin', 'Portuguese', 'Russian', 'Spanish', 'Tagalog', 'Turkish', 'Urdu', 'Vietnamese',
]

export const PROFICIENCIES: Proficiency[] = [
  'Elementary',
  'Limited working',
  'Professional working',
  'Full professional',
  'Native or bilingual',
]
