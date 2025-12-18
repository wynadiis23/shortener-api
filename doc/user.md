# User API Spec

## Register User

Endpoint: POST api/users
Request Body:

```json
{
  "username": "some-username",
  "password": "some-password",
  "username": "username"
}
```

Response Body (Success):

```json
{
  "data": {
    "username": "username"
  }
}
```

Response Body (Failed):

```json
{
  "errors": "username must not blank,.."
}
```

## Login User

Endpoint: GET api/users
Request Body:

```json
{
  "username": "some-username",
  "password": "secret"
}
```

Response Body (success):

```json
{
  "data": {
    "username": "username",
    "token": "token"
  }
}
```
