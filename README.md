# Airports

The application displays a list of international airports.

## Stubby configuration

The application consumes data from a Stubby server (Node.js server).
The server responses are already configured.

- Stub configuration file: `./stubbs/stubby.json`
- Request/response payload files: `./stubbs/data/*`
- Requests to the server must include a `securityKey` header (any value is accepted)

## Test objective

### Configuration

- Upgrading this project to the latest Angular version will be evaluated.
- Create a `package.json` script that starts both stubs and serve at the same time.

### Application

- Refactor the application.
- Refactor `airports-list-component` so all elements are reusable.
- Create an airport detail screen.
- Implement navigation between screens.
- Implement unit tests in at least one component and one service.
- Create a login screen to generate the security key and manage the session in the application:
  - Show the username in the header
  - Log out
  - Restrict page access based on login state
  - Add `securityKey` to requests
- Manage application state using REDUX.

### Styles

- The page should match the provided Figma design.
- HTML and CSS optimization and lightweight techniques will be valued.
- Encapsulation and accessibility will be considered.
- Design the other pages based on the Figma style.

*Application accessibility will be positively valued.* <br>
*Any extra points beyond the required ones will be valued very positively.*

**Create a `README2.md` documenting the completed tasks.**
