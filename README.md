# TaskManager API

Express REST API using Mongoose models for users and tasks. Routes are grouped under `/api/auth`, `/api/tasks`, and `/api/users`; controllers delegate persistence and business rules to services.

See the repository [README](../README.md) for setup, environment variables, endpoint details, and deployment requirements.

## MongoDB Atlas

Copy `.env.example` to `.env` and set `MONGODB_URI` to an Atlas SRV connection string:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-host>/<database>?retryWrites=true&w=majority
```

Allow the backend host's public IP in the Atlas Network Access settings and add a database user with permissions for the selected database. The backend reuses one Mongoose client for the lifetime of the server process.
