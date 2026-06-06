# Diagrama UML simplificado

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +password
    +role
    +active
  }
  class Politician {
    +id
    +name
    +party
    +office
    +state
    +categoryId
  }
  class Proposal {
    +id
    +title
    +summary
    +status
    +politicianId
  }
  class Comment {
    +id
    +text
    +rating
    +moderated
  }
  class Favorite {
    +id
    +targetType
    +targetId
  }
  User "1" --> "many" Comment
  Politician "1" --> "many" Proposal
  Politician "1" --> "many" Comment
  User "1" --> "many" Favorite
```
