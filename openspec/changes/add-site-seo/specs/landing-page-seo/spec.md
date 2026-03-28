## ADDED Requirements

### Requirement: Landing page publishes canonical and social metadata
The system SHALL render a canonical URL, description metadata, Open Graph metadata, and Twitter card metadata for the public landing page using the production site URL and page content defaults.

#### Scenario: Homepage metadata is rendered
- **WHEN** a crawler or browser requests the homepage
- **THEN** the HTML head includes a canonical URL for the homepage
- **AND** the HTML head includes description, Open Graph, and Twitter metadata derived from site data

#### Scenario: Metadata stays consistent with configured domain
- **WHEN** the production site URL is changed in the central site configuration
- **THEN** the canonical URL and social preview URLs use that same configured domain

### Requirement: Site exposes crawl directives and sitemap
The system SHALL expose a `robots.txt` resource and a sitemap resource for the public site, both aligned with the production domain.

#### Scenario: Robots file references sitemap
- **WHEN** a crawler requests `robots.txt`
- **THEN** the response allows indexing of the public landing page
- **AND** the response includes the absolute URL of the sitemap resource

#### Scenario: Sitemap lists the homepage
- **WHEN** a crawler requests the sitemap resource
- **THEN** the sitemap includes the homepage absolute URL under the production domain

### Requirement: Site publishes organization and FAQ structured data
The system SHALL expose JSON-LD structured data for the organization and for FAQ content that is visibly present on the landing page.

#### Scenario: Organization structured data is present
- **WHEN** the homepage is rendered
- **THEN** the page includes JSON-LD describing the educational robotics center with its name, URL, contact details, and address from site data

#### Scenario: FAQ structured data mirrors visible FAQ content
- **WHEN** the homepage is rendered
- **THEN** the page includes JSON-LD for FAQ entries generated from the same question-and-answer content shown to users
