# Search - User Guides

## Search Block

Provides a search input field for querying posts and documents.

![Search Block](./images/SEARCH_BAR.png)

### Search Block Features

- Simple search bar for user queries
- Integrates with other search blocks for advanced filtering and results

### Search Block Settings

- No user-configurable settings

### Search Block Usage

1. Add the Search block to any page or template.
2. Optionally combine with filter, results, and metadata display blocks for a complete search experience.


## Search Active Filters Block

Displays currently applied filters and allows users to clear them.

![Search Active Filters Block](./images/SEARCH_ACTIVE_FILTERS.png)

### Search Active Filters Features

- Shows all active filters as tags
- Remove individual filters or clear all
- Responsive layout

### Search Active Filters Settings

- No user-configurable settings

### Search Active Filters Usage

1. Add the Search Active Filters block above your search results.
2. The block automatically displays applied filters and allows users to remove them.


## Search Modal Block

Provides a modal overlay for search, allowing nested blocks inside.
![Search Modal Block](./images/SEARCH_MODAL.png)


### Search Modal Features

- Modal overlay for search interface
- Supports InnerBlocks (add any blocks inside the modal)
- Keyboard accessible

### Search Modal Settings

- No user-configurable settings

### Search Modal Usage

1. Add the Search Modal block to your page.
2. Add other blocks (e.g., Search, Filters, Results) inside the modal.
3. Modal opens/closes via trigger button.

## Search Post Filter Block

Enables filtering search results by post type and custom metadata.

![Search Post Filter Block](./images/SEARCH_POST_TYPE_FILTER.png)

### Search Post Filter Features

- Multi-select post type filtering
- Customizable underline color for filter UI
- Dynamic filter options

### Search Post Filter Settings

- **Post Types**: Select which post types users can filter by.
- **Underline Color**: Choose the color for the underline indicating the active filter.

### Search Post Filter Usage

1. Add the Search Post Filter block to your search results area.
2. Configure post types and underline color in the block settings panel.
3. Users can select multiple filter options to narrow results.


## Search Result Count Block

Displays the total number of search results.

![Search Result Count Block](./images/SEARCH_RESULT_COUNT.png)

### Search Result Count Features

- Shows dynamic result count as filters change
- Responsive design

### Search Result Count Settings

- No user-configurable settings

### Search Result Count Usage

1. Add the Search Result Count block above your search results.
2. The block automatically counts and displays results.

## Search Results Post Metadata Display Block

Displays custom metadata and taxonomy information for each search result.

![Search Results Post Metadata Display Block](./images/SEARCH_RESULTS_METADATA.png)

### Search Results Post Metadata Display Features

- Shows custom post metadata fields
- Displays taxonomy terms and categories
- Customizable font size for metadata display
- Automatically excludes internal/version fields

### Search Results Post Metadata Display Settings

- **Font Size**: Set metadata text size

### Search Results Post Metadata Display Usage

1. Add the Search Results Post Metadata Display block below your search results.
2. Configure font size in the block settings panel.
3. Metadata displays automatically for each result.

### Excluded Fields

- `document_file_id`, `document_file_versions`, `document_file_url`, `document_file_name`, `document_file_size`, `document_file_type`, `inpage_nav`, `show_inpage_nav`, and any field prefixed with `_`.

## Search Results Sort Block

Enables users to reorder search results by various fields and sort directions.

![Search Results Sort Block](./images/SEARCH_RESULTS_SORT.png)

### Search Results Sort Features

- Sort by title, date, or custom metadata fields
- Ascending/descending sort options
- Select default sort field and order

### Search Results Sort Settings

- **Sort Field**: Choose which metadata field to sort by
- **Sort Order**: Select sort direction (newest, oldest, asc, desc)

### Search Results Sort Usage

1. Add the Search Results Sort block above or below your search results.
2. Configure sort field and order in the block settings panel.
3. Users can change sort order on demand.

## Search Taxonomy Filter Block

Enables filtering search results by WordPress taxonomies (categories, tags, custom taxonomies).

![Search Taxonomy Filter Block](./images/SEARCH_TAXONOMY_FILTER.png)

### Search Taxonomy Filter Features

- Multi-select taxonomy filtering
- Dynamic term lists
- Hierarchical taxonomy support

### Search Taxonomy Filter Settings

- **Taxonomies**: Select which taxonomies users can filter by.

### Search Taxonomy Filter Usage

1. Add the Search Taxonomy Filter block to your search results area.
2. Configure taxonomies in the block settings panel.
3. Users can select terms to filter results.
