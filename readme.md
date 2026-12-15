###

Build & run the project for Dev

```
npx parcel src/index.html
```

###

Build the project for PROD ( minified)

```
npx parcel build src/index.html
```

## Episode 4

- Init Swiggy Projet
- Design AppLayout, Header, Body Components
- Css Styling for the Resturant Card, Logo, Swiggy logo, Nav bar in Header component
- Dummy data for Resturants
- `React Props` -> render the dummy resturant data on our list page

## Episode 5

- Restructured the app
- Feature | Button : Fetch Top rated Resturants
  - Click handler prop on the button | `onClick` Event Listener
  - React Hook : `useState`
    - `state` variable
    - function to set the set variable
    - `React Fiber` dicussion
    - `Virtula DOM` discussion

## Episode 6

- Mockdata structure to match API data

- React Hook : `useEffect`
  - The Body component rendering finishes
  - `useEffect` Hook's callback function is called
    - Calls the actual API, fetches the data ( Data Population )
    - Body fucntional component re-renders, with the use of arg[1] of `useState` hook
    - Body is re-rendered with actual API data
  - Bug Fix | ResturantCard Component not rendering
    - patch documentation : `Issue 1`

- `Shimmer UI` : Shimmer Functional Component
  - Dummy UI rendering when API data is not yet with us
  - also Known as Conditional Rendering : Render based on condition

- LogIn Button | `useState` hook exercise
  - Inside Header Functional Component -> Button Component

- Search Text & Button
  - Inside Body Functional Component -> Search text & button
    - overwriting the original data
    - Issue 2 in `patch.md`

## Episode 7

- Dependency Array Discussion of useEffect hook

- `react-router@7` installation
  - createBrowserRouter function, RouterProvider Component for router configs
  - About, Contact, Functional components
  - `Error` Component to handle any unknown routes - `errorElement` parallel to default route/ AppLayout component

    ```js
    {
        path: "/",
        element: <AppLaylout />,
        errorElement: <Error />,  // Custom Error handling components for random routes
        // Have to be added on the default path and not on other paths
    }
    ```

  - `useRouterError` hook to catch all errors in routes or during rendering

- `rafce` - 'React Arrow Function Component' utility by
  - extension - `ES7+ React/Redux/React-Native snippets` by `dsznajder`

- `Outlet` component & Children Routes
  - Outlet component is the placeholder.
  - Based on what route we are in, from the children route,
    appropiate element will be filled in place of outlet component e.g. About, Contact, Body components

- link the list items in `Header` component
  - use `Link` component from react-router to move between pages
  - using `<a href='pageLink'> </a>` reloads the whole page
  - using `<Link to='pageLink'> </a>` only reloads the particular body component. header remains intact as is, no reload
    - For Link component. You have to use the route name e.g. `'/'` | `'/about'` | `'/contact'` and not the file name/loc.

- Routing
  - Client Side Routing
    - Client already has the components, when re-routed, client just loads/refreshes the differnt component
  - Server Side Routing
    - using anchor tag, trigger network call to fetch html page & re-render

- Children Routes / Dynammic routes
  - register a dynammic route e.g. `resturants/:resId` in createrBrowserRouter config
  - This component is created under `AppLayout` component, so `Header` component is sticky for all of the components.
  - Functional component `ResturantMenu` to handle the menu of a resturant
  - `useParams` hook to grab the resturantId variable i.e. the dynammic route id to handle it and pass it to API / Mock data functions
  - From the `Body` component where we return `ResturantCard` component, we return `Link` components so now the resturant cards are clickable
  - to route them to the dynammic route `Link` now has `to={'resturants/${resturant?.id}'}` as the link.
  - So what is happening, we are re-routing the user to hit the dynammic children route
  - And since react-router has the `ResturantMenu` component as the handler, it is re-directed to that component now.
  - `1 Adjustment` in `ResturantCard` component, now that we are returning a Link element e.g.

  ```jsx
  return (
    <Link to={`resturant/${resturant?.id}`} key={resturant?.id ?? 0}>
      <ResturantCard data={resturant} />
    </Link>
  );
  ```

  - the `key` prop now has to be added on the `Link` component as opposed to the `ResturantCard` component that was being returned e.g.

  ```jsx
  return <ResturantCard key={resturant?.id ?? 0} data={resturant} />;
  ```

## Episode 8

- Class Based Component
  - `UserClassComponent` example

  - class `UserClassComponent` extends `React.Component {}`
  - `constructor(props)`
    - props are passed into the constructor
    - where as functional components take the props as parameters
  - `super()` call have to be 1st inside constructor
    - to call the constructor of `React.Component`

  - `this.state` = { count: 0, user: {}}
    - state variables go inside `this.state`

  - `this.setState({})`
    - function to update the state variables.
    - pass the state variables inside the object

  - `render()`
    - method is called to render/return the jsx/html that is rendered by React

  - `componentDidMount()`
    - is called when componet is fully mounted
    - only called on the initial mount
    - make your API calls inside this

  - async `componentDidMount()`
    - await the API calls inside this.
    - useEffect does not allow an async callback

  - `componentDidUpdate()`
    - is called after render(), everytime the component is re-rendered

  - `componentWillUnmount()`
    - is called when page is redirected & component is switched
    - Do your cleanups e.g. clearInterval, cleartimeout here
    - otherwise it could cause performance issues

  - React component lifecycle
    - render-phase
    - commit-phase
    - diagram in notes

  - Order in which class based component methods are called
    - constructor
    - render
    - componentDidMount
    - render ( If re-rendered due to api call )
    - componentDidUpdate
    - componentWillUnmount ( when component is unmounted )

  - Functional Component
    - `useEffect` returns a callback function that is called when component is unmounted
    - similar to componentWillUnmount
    - this is why useEffect doesnt accept an async callback as
      - this changes the callBack function's signature to `: Promise<Function | undefined>`
      - from `: Function | undefined`
    - similarly, do your cleanups in this returned callback function of useEffect()

## Episode 9

- Custom Hooks
  - `useState`, `useEffect` hooks moved to custom hook `useResturantMenu`
  - custom hooks are reusable, think of them as click & expand
  - the state variable isnt local to the custom hook, but it is local to the component the are used inside of e.g. ResturantMenu component

- Feature : User is Online or Offline
  - When user is offline, If he clicks on a resturant menu, the API call will fail
  - Here, we want to show that user is offline rather than failing
  - `useOnelineStatus` custom hook
  - `window.addEventListner('offline', () => {})` -> To add listner when user is offline
  - `window.addEventListner('online', () => {})` -> To add listner when user is online
  - use a state variable to keep track of the status - So that whenever user goes offline <-> online, Our UI reflects that, as in react tracks the state varaible and updates or re-renders the UI.
  - we add the eventListners inside `useEffect(() => {}, [])` with empty dependency, so it adds the listners only once!
  - we can simulate offline situation in browser, when we are on home screen ( as we added this rendering on Body component only ), go to `Inspect` > `Network` > right below that, a drop down ( `No throttling` is selected ) > select `Offline`.
  - we can also simulate network conditions with `fast 4G`, `slow 4G`, `3G` as well. ( Assumption is the browser adds delay to simulate it )
  - This is how the `google Dyno game` is there, check the online status
  - useful feature for chat applications as well
  - onlineStatus field in `Header` component in the nav bar - Online Status feature
- Lazy Loading | bundling
  - When our single minified js bundle file is too big, we have to break it down for a big app ( ours is 2.5MB atm )
  - A good rule is, bundle all components relative to a single feature & bundle that.
  - We added a `Grocery` component to simulate a Different feature & it's components. ( `Header.jsx` & `Grcoery.jsx` )
  - `lazy` function exported from react, that takes a CB. accepts an import.

  ```js
  //* Lazy Loading for chunking
  const Grocery = lazy(() => import("./components/Grocery"));
  ```

  - The object returned by `lazy` is wrapped with `Suspense` component with a `fallback` added ( `app.js` )

```js
    {
        path: "/grocery",
        element: (
          <Suspense fallback={<Shimmer />}>
            <Grocery />
          </Suspense>
        ), //* Wrap with Suspense element to show the fallBack rendering while this loading is in flight
      }
```

- So now, when we navigate to `grocery`, this component is loading at that time ( On Demand ) and also is exculded from our import during app startup.
- a seperate `Grocery*.js` file is generated inside Dist, along with it's source map file
- the `Suspense` component is needed as while this js loading is on flight, react has to render something ( very minute duration in ms )
- without this `Suspense` Component, React might throw error while rendering.

## Episode 10

Configs:

- Install tailwind css with parcel
  - https://tailwindcss.com/docs/installation/framework-guides/parcel
- The configs are different in practice than the video, [ Starting with Tailwind CSS v4.0, a tailwind.config.js or .ts file is no longer needed ]
- Tailwind extension : `Tailwind CSS IntelliSense`.

Usage:

- Removed all css classes and added tailwind provided classes, E.G. `m-3` `p-3` `flex` etc.
- Add css class for hover action. `ResturantCard` component -> `className="hover:bg-gray-400"` adds this background color on hover action
- when you add new classes, the file is built by the bundler ( parcel | vite | webpack )

```html
<button className="flex px-4"></button>
```

and that class is added to the build.css ( internal file ) E.G. by tailwind library

```css
.px-4 {
  padding-left: 1rem;
  padding-right: 1rem;
}
```

- `className=" bg-gray-200 sm:bg-yellow-100 lg:bg-green-100"` in `Header` gives you responsive design
- when device is samll, bg is grey, device size > sm gives you yellow, device size > lg gives you green header backgrounds
- `sm`, `md`, `lg`, `xl` device classes available for Screen size.
- dark mode
  - docs : https://tailwindcss.com/docs/dark-mode
  - easy usage : dark:[style you want] E.G.

  ```html
  <div class="bg-white dark:bg-black"></div>
  ```

## Episode 11

- Higher Order Component
  - Takes a component as input, enhances it and return it.
  - `withPromotedLabel` takes a `ResturantCard` as input and returns an enhanced version with Promoted label
  - Inside `Body` component, we called `withPromotedLabel(ResturantCard)` to get a `ResturantCardPromoted` component
  - Then while generating the Resturant list page,if resturant has a isPromoted field, based on that return the component
  - Usage ( Inside withPromotedLabel, while passing props )
    - When we pass data={props}, react automatically wraps it in another nested data object
    - so inside ResturantCard, we get it under props.data.data
    - Hence, have to remove 1 level of nesting here with `<ResturantCard data={props.data} />`
    - OR, use `<ResturantCard {...props} />` like this.

- Feature: `ResturantMenu` - add multiple sections according to the Menu data
  - `ResturantCategory` component
  - `className="w-6/12"` gives you half the width of the page. Tailwind divides the page in 12 sections.
  - `mx-auto` gives automatic margin to sides i.e. Margin on X axis

- Collapsible Category Section
  - `Data` Layer ( React state, props, local variables ) | `UI` Layer ( Static Data, Presentation )
  - Data layer has the state variables, If we want to make the category collapsible, when we click on the Category Header - we have to use state variables, which will hold the states of the child `Accordian body` Items.
  - this state variable will decide whether the item list will be shown or not
  - Very simple toggle with state variable -> `showItems` state variable in `ResturantCategory` component
  - If the state=true, set it to false on next click. If var =false, make the items = null. So nothing is displayed.

- Higher Order Component Usage : `NestedResturantCategory` with function `withNestedItemCategory()`
  - For certain data, it has a Category header, inside it has nested categories which turn into `ResturantCategory` component data structure

- React Dev Tool Extension
  - In inspect > Components | Profiler | Suspense
  - Coponents : Treat this as virtual DOM ( Left Side ) | Right side ( data that is rendered )
  - Profiler : Flamegraph - Records the journey and gives you metrics

- Collapsible Category Section | Enhancement
  - If you expand 1 accordion, all other accordions should collapse.
  - How we built the accordian, there, we would make the entire items array for the category = null.
  - This has to be controlled from `ResturantMenu` component.
  - Basically, all the categories will remain, but other than the current expanded one, all the other one's items will be empty.
  - It is difficult to do it from within `ResturantCategory`, so we will move them showItems state variable to the parent i.e. `ResturantMenu` component.
  - Hence comes `Lifting The State Up`. I.E. whenever a state needs to be shared with siblings, we lift the state up to the closest common ancestor to make it a sole source of truth.

  - Simply put, The state will literally go from the children `ResturantCategory` to `ResturantMenu`.
  - So, `ResturantMenu` will now hold a state variable, which tracks which category to expand. It will have state variable that will hold an index. It will pass a variable to the `ResturantCategory` to show it's items, instead of the `ResturantCategory` deciding for itself. This is a `controlled` component now, earlier this was an uncontrolled component.
  - Initially the showIndex state variable in `ResturantMenu` will be the 1st category.
  - The setShowIndex function ( function returned by the useState hook ) will be send to the `ResturantCategory` as a callback funtion.
  - The onClink handler will still remian with `ResturantCategory`. Just on clicking on this, instead of setting it's own state variable, it will call the callback function sent to it, which will call the parent `ResturantMenu`'s setShowIndex function.
  - As a result, the `ResturantMenu` will again render it's child, the current showIndex will be set to the category that is clicked, as it's id is set by the child component on the click event of the header of that category component.
  - Hence only that category will be getting showItems = true, all others will get it as false. Which means only for that category, menu items will be displayed.

- Props Drilling
  - Passing props to appropiate child component by passing it down the chain, N layers passing to reach the destined child component which will use it.
