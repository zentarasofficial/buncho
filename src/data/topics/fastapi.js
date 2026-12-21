// Topic: FastAPI (AI category). Copy this file to add another topic, then import it in ../question-data.js
export const fastapi = {
  name: 'FastAPI',
  slug: 'fastapi',
  questions: [
    {
      title: 'What is FastAPI and why is it so popular?',
      level: 'EASY', asked: 68, companies: ['Samsung', 'Amazon', 'Ericsson', 'Microsoft', 'Akamai', 'LTIMindtree', 'TCS', 'Google', 'Arista', 'Meta', 'Cisco', 'Deloitte', 'Palo Alto Networks'],
      answer: {
        summary: 'A modern Python framework for building APIs where type hints drive validation, serialization and docs.',
        blocks: [
          { type: 'points', title: 'Why it is popular', items: [
            'High performance (comparable to Node.js and Go)',
            'Less code and fewer bugs from type-hint-driven validation',
            'Automatic interactive OpenAPI docs and great editor support',
            'Common for microservices, ML model APIs and LLM backends',
          ] },
        ],
      },
    },
    {
      title: 'What roles do Starlette, Pydantic and ASGI play in FastAPI?',
      level: 'EASY', asked: 55, companies: ['Airtel', 'Datadog', 'Zomato', 'HCL', 'MongoDB', 'Juniper', 'Ericsson', 'Goldman Sachs', 'Microsoft', 'Walmart', 'Zoho', 'KPMG', 'Wipro', 'Slack', 'Cisco'],
      answer: {
        summary: 'Starlette is the web toolkit, Pydantic handles data, ASGI is the server interface.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Starlette', text: 'Routing, requests, responses, middleware, WebSockets, test client.' },
            { title: 'Pydantic', text: 'Defines models, validates and parses data; FastAPI turns models into JSON Schema for docs.' },
            { title: 'ASGI', text: 'Standard interface between async servers (Uvicorn) and apps; supports async, WebSockets and long-lived connections.' },
          ] },
        ],
      },
    },
    {
      title: 'How does FastAPI differ from Flask and Django?',
      level: 'EASY', asked: 60, companies: ['HCL', 'Flipkart', 'Deloitte', 'Twilio', 'Myntra', 'Freshworks', 'Salesforce', 'Palo Alto Networks', 'Tech Mahindra', 'Mphasis', 'Zoho', 'Juniper', 'Snap', 'Slack', 'AMD'],
      answer: {
        summary: 'FastAPI is async and API-focused, Flask is minimal, Django is full-stack.',
        blocks: [
          { type: 'cards', items: [
            { title: 'FastAPI', text: 'Modern, asynchronous, built for high-performance APIs.' },
            { title: 'Flask', text: 'Minimal microframework for general web development.' },
            { title: 'Django', text: 'All-in-one, full-stack framework.' },
          ] },
        ],
      },
    },
    {
      title: 'How do you create and run a FastAPI application?',
      level: 'EASY', asked: 50, companies: ['Meta', 'Nvidia', 'HPE', 'Akamai', 'Flipkart', 'Jio', 'Airtel', 'Nokia', 'HCL', 'Huawei', 'Cognizant', 'Ericsson', 'Netflix', 'Arista'],
      answer: {
        summary: 'Install fastapi[standard], define routes in main.py and start a server.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Install', text: 'pip install "fastapi[standard]" (or fastapi plus uvicorn)' },
            { title: 'Define the app', text: 'app = FastAPI(title=..., version=...) with route functions in main.py' },
            { title: 'Run in development', text: 'fastapi dev main.py, or uvicorn main:app --reload' },
            { title: 'Run in production style', text: 'uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4' },
          ] },
        ],
      },
    },
    {
      title: 'How do you define routes (path operations)?',
      level: 'EASY', asked: 52, companies: ['Uber', 'EY', 'Fortinet', 'Nagarro', 'Palo Alto Networks', 'Huawei', 'ServiceNow', 'PwC', 'Akamai', 'SAP', 'Datadog', 'Arista', 'Mphasis', 'Barclays', 'Samsung'],
      answer: {
        summary: 'Attach an HTTP method decorator to a function and declare inputs with type hints.',
        blocks: [
          { type: 'points', items: [
            'Decorators like @app.get("/") and @app.post("/items/") bind a function to a path and method',
            'Every path operation combines a path and an operation (HTTP method)',
            'Route inputs: path parameters, query parameters, request body (JSON)',
            'Parsing, validation and docs are handled automatically',
          ] },
        ],
      },
    },
    {
      title: 'What are path parameters, and what happens with a wrong type?',
      level: 'EASY', asked: 57, companies: ['Salesforce', 'Twilio', 'Nokia', 'Airtel', 'Infosys', 'IBM', 'Dell', 'GitHub', 'Tech Mahindra', 'Goldman Sachs', 'GitLab', 'Razorpay', 'Mphasis', 'Oracle', 'PhonePe'],
      answer: {
        summary: 'Dynamic URL segments in curly braces. A wrong type returns 422 before your function runs.',
        blocks: [
          { type: 'points', items: [
            'Declare /orders/{order_id} and an argument order_id: int with the same name',
            '/orders/abc cannot become an int, so FastAPI returns 422 Unprocessable Entity',
            'The JSON detail shows the location (loc), message, received input and error type',
          ] },
        ],
      },
    },
    {
      title: 'What are query parameters, and how do you validate them?',
      level: 'EASY', asked: 58, companies: ['Accenture', 'Dropbox', 'Freshworks', 'PhonePe', 'Airtel', 'LTIMindtree', 'Deloitte', 'Akamai', 'Red Hat', 'Huawei', 'Cloudflare', 'Google', 'Salesforce', 'Microsoft'],
      answer: {
        summary: 'Any function parameter not in the path is a query parameter; validate with type hints and Query().',
        blocks: [
          { type: 'cards', items: [
            { title: 'Required, optional, default', text: 'No default = required; skip: int = 0; search: str | None = None.' },
            { title: 'String constraints', text: 'min_length, max_length, pattern (regex).' },
            { title: 'Numeric constraints', text: 'gt, ge, lt, le.' },
            { title: 'Lists', text: 'list[str] with Query() accepts repeated keys like ?tags=sale&tags=new.' },
            { title: 'Grouped parameters', text: 'A Pydantic BaseModel with Annotated[Model, Query()] for many filters.' },
          ] },
        ],
      },
    },
    {
      title: 'How do you receive a request body?',
      level: 'MEDIUM', asked: 54, companies: ['SAP', 'Capgemini', 'ServiceNow', 'Intel', 'Oracle', 'Honeywell', 'Stripe', 'Zomato', 'KPMG', 'Zoom', 'Goldman Sachs', 'Zoho', 'Databricks'],
      answer: {
        summary: 'Define a Pydantic model and use it as a typed parameter on POST, PUT or PATCH routes.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Define a schema', text: 'class Item(BaseModel): name: str; price: float' },
            { title: 'Use it as a parameter', text: 'async def create_item(item: Item)' },
            { title: 'FastAPI does the rest', text: 'Reads, validates and converts the JSON body into the model' },
          ] },
        ],
      },
    },
    {
      title: 'How do path, query and body parameters work together in one endpoint?',
      level: 'EASY', asked: 43, companies: ['Dropbox', 'JPMorgan', 'Nagarro', 'SAP', 'GitHub', 'MediaTek', 'VMware', 'ServiceNow', 'Myntra', 'Ola', 'Mphasis', 'Slack'],
      answer: {
        summary: 'FastAPI tells them apart by type and declaration, and validates all at once.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Path', text: 'Matches a name in the URL, e.g. item_id.' },
            { title: 'Query', text: 'Simple types not in the path, e.g. notify: bool = False.' },
            { title: 'Body', text: 'Pydantic model parameter.' },
          ] },
          { type: 'tip', text: 'Use Path, Query and Pydantic Field() to attach validation, defaults and docs metadata.' },
        ],
      },
    },
    {
      title: 'What are response models, and why use them?',
      level: 'EASY', asked: 59, companies: ['Dropbox', 'Bosch', 'Qualcomm', 'Ola', 'Cisco', 'Flipkart', 'Spotify', 'Morgan Stanley', 'GitLab', 'Honeywell', 'Capgemini', 'Mphasis'],
      answer: {
        summary: 'A response model validates, filters and documents what the endpoint returns.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Filter sensitive data', text: 'Fields such as hashed_password are stripped before sending.' },
            { title: 'Validate outgoing data', text: 'Checks your code returns the promised types.' },
            { title: 'Accurate docs', text: 'Builds example payloads and schemas in Swagger UI.' },
          ] },
          { type: 'tip', text: 'Use response_model=UserPublic with a separate UserCreate input model.' },
        ],
      },
    },
    {
      title: 'How do you set status codes and return errors?',
      level: 'EASY', asked: 51, companies: ['Amazon', 'Myntra', 'Mphasis', 'Twitter (X)', 'Databricks', 'PhonePe', 'Stripe', 'Accenture', 'VMware', 'Netflix', 'Barclays', 'Ola', 'Paytm', 'Jio', 'Apple'],
      answer: {
        summary: 'Set success codes with status_code on the decorator; raise HTTPException for errors.',
        blocks: [
          { type: 'points', items: [
            '@app.post("/items/", status_code=status.HTTP_201_CREATED)',
            'raise HTTPException(status_code=404, detail="Item not found")',
            'Use the status module constants for readability',
          ] },
        ],
      },
    },
    {
      title: 'Which HTTP status codes should you know?',
      level: 'EASY', asked: 56, companies: ['Snowflake', 'Ericsson', 'TCS', 'Tech Mahindra', 'Airtel', 'Juniper', 'Cognizant', 'Deloitte', 'Infosys', 'PwC', 'Visa', 'Dell', 'Dropbox', 'Bosch', 'Broadcom'],
      answer: {
        summary: 'Know the common success, client error and server error codes.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Success', text: '200 OK, 201 Created, 204 No Content.' },
            { title: 'Client errors', text: '400 Bad Request, 401 Unauthorized (not authenticated), 403 Forbidden (not allowed), 404 Not Found, 409 Conflict, 429 Too Many Requests.' },
            { title: 'Server errors', text: '500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable, 504 Gateway Timeout.' },
          ] },
        ],
      },
    },
    {
      title: 'How does request validation work, and what does a 422 response look like?',
      level: 'EASY', asked: 53, companies: ['Capgemini', 'Swiggy', 'Razorpay', 'PhonePe', 'Snap', 'Oracle', 'Barclays', 'Persistent', 'Spotify', 'GitLab', 'NetApp', 'TCS'],
      answer: {
        summary: 'FastAPI validates path, query, headers, cookies and body against type hints before calling your function.',
        blocks: [
          { type: 'points', items: [
            'On failure it returns 422 with a detail list',
            'Each error has loc (e.g. body and field), msg and type',
            'Customize with a RequestValidationError handler',
          ] },
        ],
      },
    },
    {
      title: 'What is automatic API documentation, and how is it generated?',
      level: 'EASY', asked: 47, companies: ['Qualcomm', 'Amazon', 'Akamai', 'PhonePe', 'VMware', 'Myntra', 'Oracle', 'Databricks', 'Nagarro', 'Apple', 'GitLab', 'Morgan Stanley', 'Red Hat', 'Barclays'],
      answer: {
        summary: 'FastAPI builds an OpenAPI schema from routes, hints and models, and serves interactive docs.',
        blocks: [
          { type: 'points', items: [
            'Schema at /openapi.json, Swagger UI at /docs, ReDoc at /redoc',
            'Try endpoints in the browser; docs always match the code',
            'Improve with summary, description, tags, examples and field descriptions',
            'Disable or move in production with docs_url, redoc_url, openapi_url',
          ] },
        ],
      },
    },
    {
      title: 'What is the difference between async def and def endpoints?',
      level: 'MEDIUM', asked: 71, companies: ['Mphasis', 'MongoDB', 'Dropbox', 'Nokia', 'SAP', 'GitHub', 'Deloitte', 'Lenovo', 'Spotify', 'Airtel', 'Adobe', 'Bosch'],
      answer: {
        summary: 'async def runs on the event loop; plain def runs in a thread pool. Blocking calls in async def freeze everything.',
        blocks: [
          { type: 'compare',
            left: { title: 'async def', items: ['Runs on the event loop', 'Await non-blocking work (async DB drivers, httpx, async LLM clients)', 'A blocking call (time.sleep, requests, heavy CPU) freezes every request'] },
            right: { title: 'def', items: ['Runs in a worker thread pool', 'Safe for blocking libraries', 'Limited by thread pool size'] } },
          { type: 'tip', text: 'Use async def only if everything inside is awaitable. CPU-heavy work belongs in a process pool or task queue.' },
        ],
      },
    },
    {
      title: 'How does FastAPI use Python type hints?',
      level: 'MEDIUM', asked: 46, companies: ['Huawei', 'LTIMindtree', 'Palo Alto Networks', 'Meta', 'Cloudflare', 'Amazon', 'Microsoft', 'Nokia', 'Infosys', 'Atlassian', 'TCS', 'Oracle', 'Juniper'],
      answer: {
        summary: 'It inspects function signatures at startup to drive conversion, validation, parameter source and docs.',
        blocks: [
          { type: 'points', items: [
            'Types decide conversion and validation, and whether a parameter is path, query or body',
            'Defaults and Optional types decide required versus optional',
            'Annotated adds metadata (Query, Path, Header, Depends); return annotations can serve as response models',
            'Plain Python does not enforce hints at runtime; FastAPI and Pydantic do',
          ] },
        ],
      },
    },
    {
      title: 'What is the lifecycle of a request in FastAPI?',
      level: 'MEDIUM', asked: 62, companies: ['Visa', 'Oracle', 'Intel', 'Airtel', 'Ericsson', 'Samsung', 'Qualcomm', 'Jio', 'Akamai', 'Zoom', 'Mphasis', 'Lenovo', 'HPE'],
      answer: {
        summary: 'Server, middleware, router, dependencies, validation, your function, response model, back through middleware.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Server', text: 'Uvicorn receives the request and passes it to the app' },
            { title: 'Middleware', text: 'Runs in order' },
            { title: 'Routing', text: 'Router matches path and method' },
            { title: 'Dependencies and validation', text: 'Sub-dependencies resolved, parameters and body validated' },
            { title: 'Your function', text: 'Runs the endpoint' },
            { title: 'Response', text: 'Filtered and serialized via the response model, response middleware in reverse, then sent; background tasks run afterwards' },
          ] },
        ],
      },
    },
    {
      title: 'How do you organize a larger FastAPI project with APIRouter?',
      level: 'MEDIUM', asked: 63, companies: ['Snap', 'Snowflake', 'Meesho', 'MediaTek', 'Spotify', 'Bosch', 'Twitter (X)', 'EY', 'Qualcomm', 'Goldman Sachs', 'AMD', 'Freshworks', 'Twilio', 'Amazon'],
      answer: {
        summary: 'Split endpoints into routers with prefix and tags, and separate concerns into folders.',
        blocks: [
          { type: 'points', items: [
            'router = APIRouter(prefix="/users", tags=["users"]); app.include_router(router)',
            'Routers can carry shared dependencies',
            'Layout: app/main.py, routers/, schemas/, models/, services/, core/config.py, tests/',
          ] },
        ],
      },
    },
    {
      title: 'How do you read headers, cookies and form data?',
      level: 'EASY', asked: 35, companies: ['LTIMindtree', 'Apple', 'ServiceNow', 'Snap', 'Infosys', 'HPE', 'Meesho', 'Ola', 'Mphasis', 'Nvidia', 'Amazon', 'AMD', 'Adobe', 'KPMG', 'Tesla'],
      answer: {
        summary: 'Use Header(), Cookie() and Form() parameters.',
        blocks: [
          { type: 'points', items: [
            'Underscores in header parameter names become hyphens (user_agent maps to User-Agent)',
            'Form data needs the python-multipart package',
            'A request cannot contain both a JSON body and form fields',
          ] },
        ],
      },
    },
    {
      title: 'What are the HTTP methods, and which are idempotent?',
      level: 'EASY', asked: 54, companies: ['PwC', 'MongoDB', 'Cognizant', 'Airbnb', 'GitHub', 'Cisco', 'Twitter (X)', 'Twilio', 'Razorpay', 'Slack', 'HCL', 'IBM'],
      answer: {
        summary: 'Idempotent means repeating the request has the same effect as sending it once.',
        blocks: [
          { type: 'cards', items: [
            { title: 'GET', text: 'Retrieves data. Safe and idempotent.' },
            { title: 'POST', text: 'Creates or triggers an action. Not idempotent.' },
            { title: 'PUT', text: 'Replaces a resource. Idempotent.' },
            { title: 'PATCH', text: 'Partial update. Usually idempotent, not guaranteed.' },
            { title: 'DELETE', text: 'Removes a resource. Idempotent.' },
          ] },
          { type: 'tip', text: 'REST conventions: nouns for resources (/users/42), proper status codes, pagination for lists, versioned paths.' },
        ],
      },
    },
    {
      title: 'Write a minimal CRUD API in FastAPI.',
      level: 'MEDIUM', asked: 65, companies: ['PayPal', 'Mphasis', 'Google', 'Spotify', 'Barclays', 'Freshworks', 'Datadog', 'Samsung', 'Akamai', 'JPMorgan', 'Microsoft', 'Snap'],
      answer: {
        summary: 'A model, one endpoint per operation and correct status codes. An in-memory dict is enough to show structure.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Model', text: 'class Item(BaseModel) with name and price; items: dict[int, Item]' },
            { title: 'Create', text: 'POST /items with status 201, assign an incrementing ID' },
            { title: 'Read', text: 'GET /items/{item_id}, raise 404 if missing' },
            { title: 'Update', text: 'PUT /items/{item_id}, 404 if missing' },
            { title: 'Delete', text: 'DELETE /items/{item_id} with 204, 404 if missing' },
          ] },
          { type: 'tip', text: 'In a real service replace the dictionary with a database session provided by a dependency.' },
        ],
      },
    },
    {
      title: 'What role does Pydantic play in FastAPI?',
      level: 'EASY', asked: 52, companies: ['Salesforce', 'IBM', 'Snowflake', 'Google', 'F5', 'Nagarro', 'Lenovo', 'Swiggy', 'Fortinet', 'Microsoft', 'Adobe', 'Snap', 'Razorpay'],
      answer: {
        summary: 'Defines data shapes and validates, converts and serializes data using type hints.',
        blocks: [
          { type: 'points', items: [
            'Used for request bodies, response models, settings and JSON Schema in the docs',
            'Missing fields or wrong types are rejected before your function runs',
            'Lax mode coerces where sensible ("5" becomes 5)',
            'Pydantic v2 uses model_dump() and model_validate() (replacing dict() and parse_obj()); core written in Rust',
          ] },
        ],
      },
    },
    {
      title: 'How do you add constraints to fields with Field()?',
      level: 'EASY', asked: 44, companies: ['Airbnb', 'Juniper', 'Akamai', 'Razorpay', 'LTIMindtree', 'Cloudflare', 'Tech Mahindra', 'Siemens', 'Cisco', 'Oracle', 'Deloitte', 'Adobe', 'Persistent', 'Datadog'],
      answer: {
        summary: 'Field() adds validation rules and metadata to model attributes.',
        blocks: [
          { type: 'points', items: [
            'Numeric bounds: gt, ge, lt, le',
            'String min_length, max_length and pattern',
            'Defaults, descriptions and examples that appear in docs',
            'EmailStr needs pip install email-validator',
          ] },
        ],
      },
    },
    {
      title: 'How do you write custom validators?',
      level: 'MEDIUM', asked: 45, companies: ['Flipkart', 'Huawei', 'AMD', 'IBM', 'Cisco', 'F5', 'Arista', 'Broadcom', 'Jio', 'Uber', 'Samsung', 'Amazon', 'Deloitte'],
      answer: {
        summary: 'field_validator for one field, model_validator for cross-field rules; raising ValueError becomes a 422.',
        blocks: [
          { type: 'compare',
            left: { title: 'field_validator', items: ['Validates a single field', 'Use with @classmethod', 'Example: password length of at least 8'] },
            right: { title: 'model_validator(mode="after")', items: ['Validates across fields', 'Example: password equals confirm'] } },
        ],
      },
    },
    {
      title: 'How do you model nested objects, lists and optional fields?',
      level: 'EASY', asked: 37, companies: ['Meesho', 'Nvidia', 'JPMorgan', 'Spotify', 'Persistent', 'Accenture', 'Razorpay', 'Fortinet', 'Mphasis', 'Google', 'Microsoft', 'Uber'],
      answer: {
        summary: 'Models can contain other models and typed collections.',
        blocks: [
          { type: 'points', items: [
            'Nested: addresses: list[Address]',
            'Optional: nickname: str | None = None',
            'Mutable defaults: Field(default_factory=list)',
          ] },
        ],
      },
    },
    {
      title: 'Why use separate input, output and database models?',
      level: 'MEDIUM', asked: 49, companies: ['Cognizant', 'Cisco', 'Huawei', 'LinkedIn', 'Fortinet', 'Oracle', 'Morgan Stanley', 'Intel', 'Swiggy', 'Datadog', 'Mphasis', 'MongoDB', 'Samsung', 'Netflix'],
      answer: {
        summary: 'Each model exposes only what its layer should see, preventing leaks and mass assignment.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Input (UserCreate)', text: 'Accepts only what clients may send.' },
            { title: 'Output (UserPublic)', text: 'Exposes only safe fields.' },
            { title: 'Database model', text: 'Carries internal fields like hashed passwords and IDs.' },
          ] },
          { type: 'tip', text: 'Prevents clients from setting fields such as is_admin (mass assignment) and keeps the API contract stable when the database changes.' },
        ],
      },
    },
    {
      title: 'How do you implement partial updates (PATCH) correctly?',
      level: 'MEDIUM', asked: 48, companies: ['JPMorgan', 'Fortinet', 'Siemens', 'LinkedIn', 'MongoDB', 'SAP', 'Visa', 'PayPal', 'Juniper', 'PwC', 'EY', 'Spotify'],
      answer: {
        summary: 'Use an all-optional update model and apply only the fields the client sent.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Update model', text: 'All fields optional, defaulting to None' },
            { title: 'Extract sent fields', text: 'update.model_dump(exclude_unset=True)' },
            { title: 'Apply', text: 'stored.model_copy(update=changes)' },
          ] },
          { type: 'tip', text: 'Without exclude_unset, defaults would overwrite stored values with None.' },
        ],
      },
    },
    {
      title: 'What is dependency injection in FastAPI, and why is it useful?',
      level: 'MEDIUM', asked: 74, companies: ['Twitter (X)', 'Cisco', 'Airtel', 'Zoho', 'Akamai', 'Accenture', 'IBM', 'Atlassian', 'Huawei', 'Wipro', 'Infosys', 'Amazon', 'Ericsson', 'JPMorgan'],
      answer: {
        summary: 'A dependency is a function FastAPI runs before your endpoint; declare it with Depends() and its return value is injected.',
        blocks: [
          { type: 'points', items: [
            'Removes repeated code: DB sessions, auth, pagination, settings',
            'Supports sub-dependencies and is easy to replace in tests',
            'Resolved per request; one used several times in a request is evaluated once and cached',
            'A yield dependency (e.g. get_db) runs cleanup code after the response',
          ] },
        ],
      },
    },
    {
      title: 'How do sub-dependencies, class dependencies and router-level dependencies work?',
      level: 'MEDIUM', asked: 50, companies: ['Twilio', 'ServiceNow', 'Juniper', 'Texas Instruments', 'Jio', 'MediaTek', 'Razorpay', 'Wipro', 'Tesla', 'Uber', 'Zoho', 'Walmart'],
      answer: {
        summary: 'Dependencies compose, can be classes, and can be attached to routers or the whole app.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Sub-dependencies', text: 'Chain small checks: token, then current user, then role.' },
            { title: 'Class dependencies', text: 'A class with __init__ is called like a function; common for pagination.' },
            { title: 'Router or app level', text: 'dependencies=[Depends(...)] protects every route even when the return value is unused.' },
          ] },
        ],
      },
    },
    {
      title: 'What is the difference between authentication and authorization?',
      level: 'EASY', asked: 55, companies: ['ServiceNow', 'PhonePe', 'PwC', 'Persistent', 'Zomato', 'Siemens', 'Cisco', 'Honeywell', 'Google', 'SAP', 'Oracle', 'Stripe'],
      answer: {
        summary: 'Authentication verifies who you are; authorization decides what you may do.',
        blocks: [
          { type: 'compare',
            left: { title: 'Authentication', items: ['Password, token or API key', 'Failure returns 401'] },
            right: { title: 'Authorization', items: ['Roles, permissions, resource ownership', 'Failure returns 403'] } },
        ],
      },
    },
    {
      title: 'How do you implement OAuth2 with JWT authentication in FastAPI?',
      level: 'HARD', pro: true, asked: 66, companies: ['Atlassian', 'Qualcomm', 'Broadcom', 'Huawei', 'Dell', 'Fortinet', 'Arista', 'Cognizant', 'Wipro', 'Intel', 'LTIMindtree', 'Zoho'],
      answer: {
        summary: 'A token endpoint verifies credentials and returns a signed JWT; a dependency decodes it on each request.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Login', text: 'Client posts credentials to /token (OAuth2PasswordRequestForm)' },
            { title: 'Verify', text: 'Server checks the hashed password' },
            { title: 'Issue JWT', text: 'Signed token with sub and expiry' },
            { title: 'Bearer token', text: 'Client sends Authorization: Bearer <token>' },
            { title: 'Dependency', text: 'get_current_user decodes the token and loads the user; 401 with WWW-Authenticate on failure' },
          ] },
          { type: 'tip', text: 'Keep the secret key in the environment, use short expiry, hash passwords, always use HTTPS.' },
        ],
      },
    },
    {
      title: 'How do you protect an endpoint with an API key?',
      level: 'MEDIUM', asked: 38, companies: ['LTIMindtree', 'Amazon', 'Salesforce', 'Slack', 'Ericsson', 'JPMorgan', 'Lenovo', 'Red Hat', 'IBM', 'Jio', 'Deloitte', 'Barclays', 'Mphasis', 'Microsoft'],
      answer: {
        summary: 'Use APIKeyHeader as a dependency and compare in constant time. Suits service-to-service calls and simple internal tools.',
        blocks: [
          { type: 'points', items: [
            'APIKeyHeader(name="X-API-Key") read through Security()',
            'secrets.compare_digest against a key from environment variables',
            'Attach with dependencies=[Depends(verify_api_key)]',
          ] },
        ],
      },
    },
    {
      title: 'How should passwords be stored?',
      level: 'EASY', asked: 58, companies: ['Wipro', 'Razorpay', 'Nokia', 'Snowflake', 'Swiggy', 'Intel', 'Salesforce', 'Zomato', 'Cisco', 'Myntra', 'Atlassian', 'IBM', 'Twitter (X)'],
      answer: {
        summary: 'Never plaintext or reversible encryption; store a salted hash from a slow algorithm.',
        blocks: [
          { type: 'points', items: [
            'Use bcrypt or Argon2 (bcrypt, argon2-cffi, pwdlib)',
            'Verify by hashing the attempt and comparing',
            'Plain SHA-256 is too fast and unsuitable',
            'Add rate limiting and lockouts against brute force',
          ] },
        ],
      },
    },
    {
      title: 'What is CORS, and how do you configure it in FastAPI?',
      level: 'MEDIUM', asked: 61, companies: ['Ericsson', 'ServiceNow', 'Cisco', 'Swiggy', 'Dell', 'Meta', 'GitHub', 'Amazon', 'Tech Mahindra', 'Arista', 'VMware', 'LTIMindtree', 'Fortinet'],
      answer: {
        summary: 'A browser rule blocking cross-origin calls unless the server allows them with CORS headers.',
        blocks: [
          { type: 'points', items: [
            'An origin is scheme + host + port; this is not a server firewall',
            'Add CORSMiddleware with exact allowed origins',
            'The wildcard "*" cannot be combined with credentials (cookies or authorization headers)',
          ] },
        ],
      },
    },
    {
      title: 'What is middleware, and when should you use it instead of a dependency?',
      level: 'MEDIUM', asked: 52, companies: ['Zomato', 'Cisco', 'Intel', 'Zoho', 'IBM', 'Google', 'VMware', 'Netflix', 'Uber', 'Akamai', 'Meesho', 'Airbnb', 'EY', 'Cloudflare'],
      answer: {
        summary: 'Middleware wraps every request and response; dependencies apply to specific routes.',
        blocks: [
          { type: 'compare',
            left: { title: 'Middleware', items: ['Runs on everything', 'Logging, timing, request IDs, CORS, compression', 'Heavy logic slows every request'] },
            right: { title: 'Dependency', items: ['Route-specific', 'Authentication, DB sessions, validation'] } },
          { type: 'tip', text: 'Code before call_next runs before the endpoint; code after it runs on the response.' },
        ],
      },
    },
    {
      title: 'How do you handle exceptions in FastAPI?',
      level: 'MEDIUM', asked: 47, companies: ['PhonePe', 'Cognizant', 'Ola', 'Meta', 'Accenture', 'Goldman Sachs', 'Snowflake', 'Datadog', 'Tesla', 'Spotify', 'Amazon', 'Twitter (X)', 'PwC'],
      answer: {
        summary: 'Raise HTTPException for expected errors; register handlers for consistent responses.',
        blocks: [
          { type: 'points', items: [
            'HTTPException: status code plus detail',
            '@app.exception_handler(CustomError) for a whole category (e.g. 503 "Database unavailable")',
            'Override RequestValidationError to change the 422 shape',
          ] },
        ],
      },
    },
    {
      title: 'What are background tasks, and when should you use a task queue instead?',
      level: 'MEDIUM', asked: 67, companies: ['Infosys', 'Mphasis', 'Snowflake', 'Qualcomm', 'LTIMindtree', 'Nvidia', 'ServiceNow', 'Freshworks', 'VMware', 'Deloitte', 'Persistent', 'Twitter (X)'],
      answer: {
        summary: 'BackgroundTasks run after the response is sent but in-process, with no retries or persistence.',
        blocks: [
          { type: 'compare',
            left: { title: 'BackgroundTasks', items: ['Quick follow-up work: send an email, write a log', 'Same process', 'Lost if the process crashes'] },
            right: { title: 'Task queue (Celery, RQ, Arq, cloud queue)', items: ['Long, CPU-heavy or must-not-lose work', 'Retries and persistence', 'Payments, file conversion, model training'] } },
        ],
      },
    },
    {
      title: 'How do you handle file uploads?',
      level: 'MEDIUM', asked: 51, companies: ['Broadcom', 'Nokia', 'Atlassian', 'Samsung', 'Oracle', 'HCL', 'Amazon', 'Arista', 'Dell', 'Zoho', 'Palo Alto Networks', 'Ola', 'Microsoft'],
      answer: {
        summary: 'Use UploadFile with python-multipart, stream in chunks, and validate everything.',
        blocks: [
          { type: 'points', items: [
            'UploadFile is a spooled file that does not load everything in memory',
            'Read in chunks (e.g. 1 MB) for large files',
            'Validate content type (415) and size (413)',
            'Never trust the client filename',
          ] },
        ],
      },
    },
    {
      title: 'How do WebSockets work in FastAPI?',
      level: 'MEDIUM', asked: 46, companies: ['LinkedIn', 'Oracle', 'Samsung', 'Huawei', 'Microsoft', 'LTIMindtree', 'Siemens', 'Adobe', 'Amazon', 'ServiceNow', 'PwC', 'Twitter (X)'],
      answer: {
        summary: 'A long-lived two-way connection for chat, live updates and token streaming.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Declare', text: '@app.websocket("/ws")' },
            { title: 'Accept', text: 'await ws.accept()' },
            { title: 'Loop', text: 'Receive and send messages until the client disconnects' },
            { title: 'Clean up', text: 'Catch WebSocketDisconnect' },
          ] },
          { type: 'tip', text: 'For broadcasts keep a connection manager; for multiple server instances add Redis pub/sub.' },
        ],
      },
    },
    {
      title: 'What are lifespan events, and how do you use them?',
      level: 'MEDIUM', asked: 59, companies: ['Snowflake', 'MediaTek', 'Walmart', 'Akamai', 'MongoDB', 'Qualcomm', 'Mphasis', 'Wipro', 'Airtel', 'Zomato', 'Dell', 'Twilio'],
      answer: {
        summary: 'Startup and shutdown logic as an async context manager, replacing deprecated on_event hooks.',
        blocks: [
          { type: 'compare',
            left: { title: 'Before yield (startup)', items: ['Load an ML model', 'Open DB and Redis pools', 'Create HTTP clients'] },
            right: { title: 'After yield (shutdown)', items: ['Close connections', 'Release resources'] } },
          { type: 'tip', text: 'Store shared resources on app.state and pass lifespan=lifespan to FastAPI().' },
        ],
      },
    },
    {
      title: 'Which response classes does FastAPI provide?',
      level: 'EASY', asked: 34, companies: ['Meesho', 'PwC', 'MongoDB', 'GitHub', 'Databricks', 'Nvidia', 'Arista', 'SAP', 'Datadog', 'NetApp', 'Capgemini', 'Lenovo'],
      answer: {
        summary: 'JSON by default, plus HTML, text, redirect, file and streaming responses.',
        blocks: [
          { type: 'cards', items: [
            { title: 'JSONResponse / ORJSONResponse', text: 'Default; ORJSON is a faster option.' },
            { title: 'HTML, PlainText, Redirect', text: 'HTMLResponse, PlainTextResponse, RedirectResponse.' },
            { title: 'FileResponse', text: 'Sends a file from disk.' },
            { title: 'StreamingResponse', text: 'Sends chunks as produced; large files and LLM tokens.' },
            { title: 'Response', text: 'Custom bytes and headers.' },
          ] },
          { type: 'tip', text: 'Set response_class on the decorator for docs, or return a response object directly to bypass response model serialization.' },
        ],
      },
    },
    {
      title: 'What security best practices apply to a FastAPI service?',
      level: 'MEDIUM', asked: 56, companies: ['HPE', 'F5', 'Ericsson', 'Zoho', 'Flipkart', 'Paytm', 'Netflix', 'VMware', 'Juniper', 'Cloudflare', 'Nokia', 'Cisco', 'AMD'],
      answer: {
        summary: 'Secure transport and secrets, strict input and output handling, and operational hardening.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Secrets and tokens', text: 'HTTPS, env vars or a secrets manager, hashed passwords, short-lived tokens with signature, expiry and audience checks.' },
            { title: 'Input and output', text: 'Pydantic validation, parameterized queries or an ORM, expose only intended fields, restrict CORS to known origins.' },
            { title: 'Operations', text: 'Rate limiting, request size limits, security headers, dependency updates, vulnerability scanning, structured logs without secrets, least-privilege credentials.' },
          ] },
        ],
      },
    },
    {
      title: 'How does FastAPI handle concurrency?',
      level: 'HARD', pro: true, asked: 60, companies: ['Google', 'Walmart', 'Infosys', 'Cisco', 'LTIMindtree', 'Nvidia', 'Stripe', 'Palo Alto Networks', 'PhonePe', 'Texas Instruments', 'Nokia', 'JPMorgan', 'Netflix', 'Fortinet'],
      answer: {
        summary: 'One event loop per worker for async I/O; a thread pool for sync endpoints; processes for real parallelism.',
        blocks: [
          { type: 'points', items: [
            'async def endpoints run on the loop and handle many requests while awaiting I/O',
            'def endpoints go to an AnyIO thread pool (default about 40 threads)',
            'The GIL means threads do not speed up CPU-bound Python; use multiple worker processes or a task queue',
            'Concurrency helps I/O-bound services (DB, HTTP, LLM calls), not CPU-heavy functions',
          ] },
        ],
      },
    },
    {
      title: 'What are the most common async mistakes in FastAPI, and how do you fix them?',
      level: 'HARD', pro: true, asked: 64, companies: ['Meta', 'Freshworks', 'Goldman Sachs', 'Honeywell', 'GitLab', 'Capgemini', 'Amazon', 'Walmart', 'Paytm', 'Razorpay', 'Bosch', 'PayPal', 'Microsoft', 'Juniper'],
      answer: {
        summary: 'The biggest one is blocking the event loop inside async def.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Blocking code in async def', text: 'requests.get, time.sleep, sync DB drivers, heavy computation freeze every request.' },
            { title: 'Fixes', text: 'Use async libraries (httpx.AsyncClient, asyncpg), declare the endpoint with plain def, or offload with run_in_threadpool or asyncio.to_thread.' },
            { title: 'Other mistakes', text: 'Forgetting await (you get a coroutine object) and creating a new HTTP client per request.' },
          ] },
        ],
      },
    },
    {
      title: 'How do you call several external APIs concurrently?',
      level: 'MEDIUM', asked: 48, companies: ['Slack', 'Databricks', 'Shopify', 'Mphasis', 'Razorpay', 'Tesla', 'Amazon', 'Swiggy', 'GitHub', 'Microsoft', 'Zoho', 'Barclays'],
      answer: {
        summary: 'asyncio.gather with a shared httpx.AsyncClient and timeouts.',
        blocks: [
          { type: 'points', items: [
            'Create the client once in lifespan and reuse it for connection pooling',
            'Set timeouts',
            'return_exceptions=True when partial results are acceptable',
            'A semaphore caps concurrency against rate-limited services',
          ] },
        ],
      },
    },
    {
      title: 'How do you handle CPU-bound or long-running work?',
      level: 'MEDIUM', asked: 55, companies: ['Google', 'ServiceNow', 'PwC', 'Juniper', 'Stripe', 'JPMorgan', 'Meesho', 'Razorpay', 'Zoho', 'Dell', 'Accenture', 'PhonePe', 'Infosys'],
      answer: {
        summary: 'Keep it off the event loop and return a job ID immediately.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Process pool', text: 'ProcessPoolExecutor with loop.run_in_executor.' },
            { title: 'Task queue', text: 'Celery, RQ, Arq, Dramatiq for retries and persistence.' },
            { title: 'Separate service', text: 'E.g. Triton or vLLM for model inference.' },
          ] },
          { type: 'tip', text: 'Client polls, or gets a webhook or WebSocket notification when the work completes.' },
        ],
      },
    },
    {
      title: 'What is the difference between Uvicorn and Gunicorn, and how many workers should you run?',
      level: 'MEDIUM', asked: 57, companies: ['JPMorgan', 'Tech Mahindra', 'PayPal', 'Snowflake', 'Accenture', 'Bosch', 'Infosys', 'Cisco', 'IBM', 'Razorpay', 'Adobe', 'Atlassian'],
      answer: {
        summary: 'Uvicorn is the ASGI server; Gunicorn is a process manager that can supervise Uvicorn workers.',
        blocks: [
          { type: 'points', items: [
            'Uvicorn also supports --workers directly',
            'Each worker is a separate process with its own memory (and its own copy of a loaded ML model)',
            'Start at 1 to 2 times the core count for I/O-bound apps, tune by load testing',
            'In Kubernetes: one Uvicorn process per container and scale with replicas',
          ] },
        ],
      },
    },
    {
      title: 'How do you connect FastAPI to a database with SQLAlchemy?',
      level: 'MEDIUM', asked: 69, companies: ['Barclays', 'Nokia', 'Goldman Sachs', 'Meta', 'Snap', 'Lenovo', 'Airbnb', 'LTIMindtree', 'Atlassian', 'Texas Instruments', 'Datadog', 'IBM', 'Walmart', 'MongoDB', 'Salesforce'],
      answer: {
        summary: 'Create the engine and session factory once; provide a session per request through a yield dependency.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Engine and sessionmaker', text: 'create_engine(url, pool_size, max_overflow, pool_pre_ping=True)' },
            { title: 'ORM models', text: 'DeclarativeBase classes, kept separate from Pydantic schemas' },
            { title: 'get_db dependency', text: 'Yield a session and close it afterwards' },
            { title: 'Use it', text: 'db: Session = Depends(get_db) and return rows through a response model' },
          ] },
        ],
      },
    },
    {
      title: 'How do you use async database access?',
      level: 'HARD', pro: true, asked: 53, companies: ['HCL', 'Razorpay', 'Meta', 'Ericsson', 'Amazon', 'LTIMindtree', 'Adobe', 'Salesforce', 'Capgemini', 'F5', 'Persistent', 'SAP', 'Bosch'],
      answer: {
        summary: 'Async engine and driver, and await every database call.',
        blocks: [
          { type: 'points', items: [
            'SQLAlchemy asyncio with asyncpg for PostgreSQL: create_async_engine, async_sessionmaker',
            'expire_on_commit=False avoids lazy-loading surprises after commit',
            'Avoid implicit lazy loading in async code; use eager loading',
            'session.get(), session.scalars() and session.execute() are awaited',
          ] },
        ],
      },
    },
    {
      title: 'How do you return ORM objects through Pydantic response models?',
      level: 'EASY', asked: 42, companies: ['Siemens', 'Accenture', 'Tech Mahindra', 'Qualcomm', 'Nokia', 'Atlassian', 'Dell', 'Freshworks', 'Huawei', 'Morgan Stanley', 'Nvidia', 'Spotify'],
      answer: {
        summary: 'Enable attribute-based validation on the schema.',
        blocks: [
          { type: 'points', items: [
            'Pydantic v2: model_config = ConfigDict(from_attributes=True)',
            'Pydantic v1 called this orm_mode',
            'Then a Pydantic model can be built from an ORM object',
          ] },
        ],
      },
    },
    {
      title: 'What is connection pooling, and how do you size it?',
      level: 'HARD', pro: true, asked: 49, companies: ['Juniper', 'Mphasis', 'Broadcom', 'LTIMindtree', 'IBM', 'Cloudflare', 'Salesforce', 'F5', 'Apple', 'Ericsson', 'Dell', 'HCL', 'Amazon', 'Deloitte', 'Paytm'],
      answer: {
        summary: 'A pool reuses open DB connections. Total connections must stay under the database limit across all instances.',
        blocks: [
          { type: 'points', items: [
            'Settings: pool_size, max_overflow, pool timeout, pool_pre_ping (detects dead connections)',
            'Total = workers x (pool_size + max_overflow)',
            'With many replicas use an external pooler such as PgBouncer',
            'Always release sessions (the yield dependency does it) to prevent pool exhaustion',
          ] },
        ],
      },
    },
    {
      title: 'How do you implement pagination?',
      level: 'MEDIUM', asked: 62, companies: ['Spotify', 'Tech Mahindra', 'Fortinet', 'Oracle', 'Qualcomm', 'MediaTek', 'Jio', 'Netflix', 'F5', 'Ericsson', 'Intel', 'SAP', 'IBM', 'Akamai', 'Paytm'],
      answer: {
        summary: 'Offset pagination is simple; cursor (keyset) pagination stays fast and stable.',
        blocks: [
          { type: 'compare',
            left: { title: 'Offset and limit', items: ['Simple', 'Slows on deep pages', 'Can skip or repeat rows when data changes'] },
            right: { title: 'Cursor (keyset)', items: ['Continues after the last seen key', 'Fast and stable', 'Return a next_cursor'] } },
          { type: 'tip', text: 'Always cap the page size (e.g. Query(ge=1, le=100)).' },
        ],
      },
    },
    {
      title: 'What is the N+1 query problem, and how do you avoid it?',
      level: 'MEDIUM', asked: 63, companies: ['Deloitte', 'Cloudflare', 'Myntra', 'ServiceNow', 'Lenovo', 'Cognizant', 'Accenture', 'Broadcom', 'Juniper', 'PayPal', 'NetApp', 'Salesforce', 'LTIMindtree'],
      answer: {
        summary: 'One query for parents plus one extra query per parent for related rows.',
        blocks: [
          { type: 'points', items: [
            'Example: loading orders, then each order\'s customer separately',
            'Fix: eager loading (joinedload, selectinload), explicit joins, or batching',
            'Detect by logging SQL or using a query profiler in development',
          ] },
        ],
      },
    },
    {
      title: 'How do you manage transactions and database migrations?',
      level: 'MEDIUM', asked: 45, companies: ['KPMG', 'Persistent', 'Mphasis', 'Morgan Stanley', 'Zoom', 'Twilio', 'JPMorgan', 'Databricks', 'HPE', 'Swiggy', 'Palo Alto Networks', 'Red Hat', 'Meta', 'Amazon', 'Zomato'],
      answer: {
        summary: 'One unit of work per request, and versioned migrations with Alembic.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Transactions', text: 'Commit once on success, roll back on errors, keep transactions short, make multi-step operations atomic.' },
            { title: 'Migrations', text: 'Alembic: generate and review scripts, run in CI and deployment, never rely on create_all in production.' },
          ] },
        ],
      },
    },
    {
      title: 'How do you test FastAPI applications?',
      level: 'MEDIUM', asked: 58, companies: ['Shopify', 'Myntra', 'Ola', 'Slack', 'Bosch', 'Texas Instruments', 'Swiggy', 'Nagarro', 'LinkedIn', 'Spotify', 'EY', 'ServiceNow'],
      answer: {
        summary: 'TestClient with pytest, covering success, validation errors and auth failures.',
        blocks: [
          { type: 'points', items: [
            'TestClient (based on httpx) calls endpoints without running a server',
            'Assert status codes and JSON (e.g. 201 on create, 422 on missing field)',
            'Async tests: httpx.AsyncClient with ASGITransport and pytest-asyncio or the anyio plugin',
          ] },
        ],
      },
    },
    {
      title: 'How do you replace dependencies (database, auth) in tests?',
      level: 'MEDIUM', asked: 54, companies: ['Cloudflare', 'Dropbox', 'Capgemini', 'Accenture', 'Dell', 'HCL', 'Akamai', 'Jio', 'Airtel', 'Amazon', 'Deloitte', 'F5', 'Arista', 'Goldman Sachs', 'Paytm'],
      answer: {
        summary: 'Swap them with app.dependency_overrides and clear after each test.',
        blocks: [
          { type: 'points', items: [
            'Override get_db with a test session and get_current_user with a fake user or mock LLM client',
            'Clear overrides after every test (in a fixture)',
            'Use a separate test database (SQLite or throwaway PostgreSQL) and roll back between tests',
          ] },
        ],
      },
    },
    {
      title: 'How do you manage configuration and secrets?',
      level: 'MEDIUM', asked: 51, companies: ['Cisco', 'Netflix', 'Huawei', 'Microsoft', 'VMware', 'Arista', 'Capgemini', 'Deloitte', 'Meta', 'Adobe', 'Tech Mahindra', 'Oracle', 'Stripe', 'Mphasis'],
      answer: {
        summary: 'pydantic-settings reads typed values from environment variables and fails fast.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Settings class', text: 'BaseSettings with typed fields and an optional .env file' },
            { title: 'Cache it', text: '@lru_cache on get_settings()' },
            { title: 'Inject it', text: 'Depends(get_settings), overridable in tests' },
          ] },
          { type: 'tip', text: 'Never commit secrets; use the environment or a secrets manager, with different settings per environment.' },
        ],
      },
    },
    {
      title: 'How do you set up logging and request tracing?',
      level: 'MEDIUM', asked: 40, companies: ['Databricks', 'Twilio', 'AMD', 'Red Hat', 'Qualcomm', 'Jio', 'Snap', 'Twitter (X)', 'Spotify', 'GitLab', 'Mphasis', 'NetApp', 'TCS', 'Uber'],
      answer: {
        summary: 'Structured logs with a request ID, plus metrics, traces and error tracking.',
        blocks: [
          { type: 'points', items: [
            'JSON logs in production; request ID from middleware or an incoming header in every log line',
            'Log latency, status code and errors without sensitive data',
            'Prometheus metrics, OpenTelemetry tracing, Sentry error tracking',
          ] },
        ],
      },
    },
    {
      title: 'How do you add rate limiting?',
      level: 'MEDIUM', asked: 53, companies: ['JPMorgan', 'Samsung', 'LTIMindtree', 'Lenovo', 'Meta', 'Walmart', 'Adobe', 'Atlassian', 'Visa', 'VMware', 'Snowflake', 'Fortinet', 'Meesho', 'Zoom'],
      answer: {
        summary: 'Limit per client (IP, API key or user) and return 429 with Retry-After.',
        blocks: [
          { type: 'points', items: [
            'Library such as slowapi, backed by Redis for multi-instance consistency',
            'Or enforce at the API gateway or reverse proxy',
            'Decorate routes, e.g. @limiter.limit("10/minute")',
          ] },
        ],
      },
    },
    {
      title: 'How do you cache responses and expensive computations?',
      level: 'MEDIUM', asked: 50, companies: ['Zomato', 'Mphasis', 'Accenture', 'F5', 'Airtel', 'Stripe', 'HPE', 'Barclays', 'Dell', 'GitHub', 'TCS', 'SAP', 'Swiggy'],
      answer: {
        summary: 'Choose a cache layer by scope, and decide keys, expiry and invalidation up front.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Redis', text: 'Shared across workers, with expiry.' },
            { title: 'In-process', text: 'lru_cache or a TTL cache for small safe data; each worker has its own copy.' },
            { title: 'HTTP caching', text: 'Cache-Control and ETag for clients and CDNs.' },
            { title: 'Model outputs', text: 'Cache outputs or embeddings by input hash.' },
          ] },
          { type: 'tip', text: 'Never cache user-specific data under a shared key.' },
        ],
      },
    },
    {
      title: 'How do you version an API?',
      level: 'EASY', asked: 41, companies: ['LinkedIn', 'Qualcomm', 'KPMG', 'Juniper', 'Cisco', 'GitHub', 'Texas Instruments', 'Palo Alto Networks', 'Databricks', 'Barclays', 'JPMorgan', 'Capgemini', 'Meta', 'Zoom', 'Netflix'],
      answer: {
        summary: 'Put the version in the path and avoid breaking changes inside a version.',
        blocks: [
          { type: 'points', items: [
            '/api/v1/... using routers with prefixes',
            'Keep old versions working while clients migrate; mark deprecated=True and announce a retirement date',
            'Adding optional fields is safe; renaming or removing fields is not',
          ] },
        ],
      },
    },
    {
      title: 'How do you containerize and deploy a FastAPI app with Docker?',
      level: 'MEDIUM', asked: 61, companies: ['Barclays', 'Mphasis', 'Intel', 'Shopify', 'Juniper', 'Nokia', 'Cloudflare', 'Paytm', 'SAP', 'Atlassian', 'Razorpay', 'VMware', 'Ericsson'],
      answer: {
        summary: 'Slim image, cached dependency layer, non-root user, Uvicorn on 0.0.0.0.',
        blocks: [
          { type: 'steps', items: [
            { title: 'Base image', text: 'python:3.12-slim' },
            { title: 'Dependencies first', text: 'Copy requirements.txt and pip install for layer caching' },
            { title: 'Copy code', text: 'Then run as a non-root user' },
            { title: 'Start', text: 'uvicorn app.main:app --host 0.0.0.0 --port 8000' },
          ] },
          { type: 'tip', text: 'Add a health check, pass config through environment variables, terminate TLS at the reverse proxy or load balancer and use Uvicorn\'s proxy headers setting.' },
        ],
      },
    },
    {
      title: 'What are health and readiness endpoints?',
      level: 'EASY', asked: 44, companies: ['LTIMindtree', 'Freshworks', 'PayPal', 'Google', 'Morgan Stanley', 'Cisco', 'Visa', 'Spotify', 'Adobe', 'HCL', 'Snap', 'Microsoft', 'Datadog', 'Mphasis'],
      answer: {
        summary: 'Liveness says the process is up; readiness says dependencies are ready for traffic.',
        blocks: [
          { type: 'compare',
            left: { title: 'Liveness (/health)', items: ['Answers quickly if the process is up', 'Orchestrator restarts if it fails'] },
            right: { title: 'Readiness (/ready)', items: ['Checks the database, model loading, etc.', 'Orchestrator routes traffic only when ready'] } },
        ],
      },
    },
  ],
};