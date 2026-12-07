( function ( wp ) {
	const {
		createElement: el,
		Fragment,
		useEffect,
		useRef,
	} = wp.element;
	const positions = [ 'is-style-image-top', 'is-style-image-bottom' ];
	const removePosition = ( className = '' ) =>
		className
			.split( /\s+/ )
			.filter( ( name ) => name && ! positions.includes( name ) )
			.join( ' ' );
	const icon = ( bottom ) =>
		el(
			'svg',
			{
				viewBox: '0 0 24 24',
				width: 24,
				height: 24,
				'aria-hidden': true,
			},
			el( 'path', {
				d: bottom
					? 'M6 14h12v6H6zM8.5 4h7v1.5h-7zm0 4h7v1.5h-7z'
					: 'M6 4h12v6H6zm2.5 10h7v1.5h-7zm0 4h7v1.5h-7z',
			} )
		);

	function PositionControls( { className, setAttributes, isSelected } ) {
		const topRef = useRef();
		const bottomRef = useRef();

		useEffect( () => {
			if ( ! isSelected ) return;

			let reordered = [];
			let frame;
			const restore = () => {
				reordered.forEach( ( [ node, order ] ) => {
					node.style.order = order;
				} );
				reordered = [];
			};
			const arrange = () => {
				restore();
				const top = topRef.current;
				const bottom = bottomRef.current;
				const toolbar = top?.closest( '[role="toolbar"]' );
				if ( ! toolbar || ! bottom || ! toolbar.contains( bottom ) ) return;

				const rightLabel = wp.i18n.__( 'Show media on right' );
				const right = Array.from( toolbar.querySelectorAll( 'button' ) ).find(
					( button ) => button.getAttribute( 'aria-label' ) === rightLabel
				);
				if ( ! right ) return;

				// Only reorder distinct siblings in a flex container. If core changes
				// its toolbar markup, leave the original controls untouched.
				let parent = right.parentElement;
				while ( parent && parent !== toolbar && ! parent.contains( top ) ) {
					parent = parent.parentElement;
				}
				if ( ! parent || ! parent.contains( bottom ) ||
					! [ 'flex', 'inline-flex' ].includes( window.getComputedStyle( parent ).display ) ) return;
				const children = Array.from( parent.children );
				const childFor = ( node ) => children.find( ( child ) => child.contains( node ) );
				const rightChild = childFor( right );
				const topChild = childFor( top );
				const bottomChild = childFor( bottom );
				if ( ! rightChild || ! topChild || ! bottomChild || rightChild === topChild || rightChild === bottomChild ) return;
				if ( children.some( ( child ) => window.getComputedStyle( child ).order !== '0' ) ) return;
				const moving = topChild === bottomChild ? [ topChild ] : [ topChild, bottomChild ];
				const ordered = children.filter( ( child ) => ! moving.includes( child ) );
				ordered.splice( ordered.indexOf( rightChild ) + 1, 0, ...moving );
				ordered.forEach( ( child, index ) => {
					reordered.push( [ child, child.style.order ] );
					child.style.order = String( index );
				} );
			};
			const schedule = () => {
				cancelAnimationFrame( frame );
				frame = requestAnimationFrame( arrange );
			};
			const observer = new MutationObserver( schedule );
			observer.observe( document.body, { childList: true, subtree: true } );
			schedule();
			return () => {
				observer.disconnect();
				cancelAnimationFrame( frame );
				restore();
			};
		}, [ isSelected ] );
		return el(
			wp.blockEditor.BlockControls,
			{ group: 'block' },
			positions.map( ( position, index ) =>
				el( wp.components.ToolbarButton, {
					key: position,
					ref: index === 0 ? topRef : bottomRef,
					icon: icon( index === 1 ),
					label:
						index === 0
							? wp.i18n.__( 'Show media on top', 'media-text-addon' )
							: wp.i18n.__( 'Show media on bottom', 'media-text-addon' ),
					isPressed: className.split( /\s+/ ).includes( position ),
					onClick: () =>
						setAttributes( {
							className: [ removePosition( className ), position ]
								.filter( Boolean )
								.join( ' ' ),
						} ),
				} )
			)
		);
	}

	wp.hooks.addFilter(
		'editor.BlockEdit',
		'media-text-addon/toolbar',
		wp.compose.createHigherOrderComponent(
			( BlockEdit ) => ( props ) => {
				if ( props.name !== 'core/media-text' ) {
					return el( BlockEdit, props );
				}
				const className = props.attributes.className || '';
				const vertical = positions.some( ( position ) =>
					className.split( /\s+/ ).includes( position )
				);
				const setAttributes = ( changes ) => {
					if (
						Object.prototype.hasOwnProperty.call(
							changes,
							'mediaPosition'
						)
					) {
						changes = {
							...changes,
							className: removePosition( className ),
						};
					}
					props.setAttributes( changes );
				};
				return el(
					Fragment,
					null,
					el( BlockEdit, {
						...props,
						attributes: vertical
							? { ...props.attributes, mediaPosition: undefined }
							: props.attributes,
						setAttributes,
					} ),
					el( PositionControls, {
						className,
						setAttributes: props.setAttributes,
						isSelected: props.isSelected,
					} )
				);
			},
			'withMediaTextToolbar'
		)
	);
} )( window.wp );
