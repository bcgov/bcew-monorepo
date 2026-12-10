import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import {
    Notice,
    PanelBody,
    TextControl,
    TextareaControl,
} from '@wordpress/components';
import { useEffect, useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { CHEFS_EMBED_VERSION } from './utils/constants';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';

import ChefsFormPreview from './components/chefs-form-preview';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @param {Object}   props               Block props.
 * @param {Object}   props.attributes    Persisted attributes.
 * @param {Function} props.setAttributes Updates block attributes.
 * @return {Element} Element to render.
 */
const Edit = ( { attributes, setAttributes } ) => {
    const { formId = '', confirmationMessage = '' } = attributes;
    const [ formIdInput, setFormIdInput ] = useState( formId );
    const [ isFormIdFocused, setIsFormIdFocused ] = useState( false );
    const [ invalidFormId, setInvalidFormId ] = useState( false );

    useEffect( () => {
        if ( ! isFormIdFocused && ! invalidFormId ) {
            setFormIdInput( formId );
        }
    }, [ formId, invalidFormId, isFormIdFocused ] );

    const updateFormId = ( value ) => {
        const input = value.trim();
        const candidate = (
            input.match( /[?&]f=([^&#]*)/ )?.[ 1 ] || input
        ).toLowerCase();
        const normalizedFormId =
            /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(
                candidate
            )
                ? candidate
                : '';

        setFormIdInput( value );
        setInvalidFormId( !! input && ! normalizedFormId );
        if ( normalizedFormId || ! input ) {
            setAttributes( { formId: normalizedFormId } );
        }
    };
    const documentationUrl =
        'https://bcgov.github.io/bcew-monorepo/docs/content/plugins/bcew-chefs-embed/';
    const editFormUrl = `https://submit.digital.gov.bc.ca/app/form/manage?f=${ formId }`;

    return (
        <>
            <InspectorControls>
                <PanelBody
                    title={ __( 'CHEFS Form', 'bcew-chefs-embed' ) }
                    initialOpen
                >
                    { formId && (
                        <p>
                            <a
                                href={ editFormUrl }
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                { __( 'Edit CHEFS Form', 'bcew-chefs-embed' ) }
                            </a>
                        </p>
                    ) }
                    <hr />
                    <TextControl
                        label={ __(
                            'Form ID or share URL',
                            'bcew-chefs-embed'
                        ) }
                        help={ __(
                            'Enter a CHEFS Form ID or share URL. The Form ID is saved.',
                            'bcew-chefs-embed'
                        ) }
                        value={ formIdInput }
                        onFocus={ () => setIsFormIdFocused( true ) }
                        onBlur={ () => setIsFormIdFocused( false ) }
                        onChange={ updateFormId }
                        __nextHasNoMarginBottom
                    />

                    { invalidFormId && (
                        <Notice status="error" isDismissible={ false }>
                            <p>
                                { __(
                                    'Enter a valid CHEFS Form ID or share URL.',
                                    'bcew-chefs-embed'
                                ) }
                            </p>
                        </Notice>
                    ) }
                    <hr />
                    <TextareaControl
                        label={ __(
                            'Confirmation message',
                            'bcew-chefs-embed'
                        ) }
                        help={ __(
                            'Plain text shown after a successful submission.',
                            'bcew-chefs-embed'
                        ) }
                        value={ confirmationMessage }
                        onChange={ ( value ) =>
                            setAttributes( { confirmationMessage: value } )
                        }
                        __nextHasNoMarginBottom
                    />
                    <hr />

                    <p>
                        <strong>
                            { __(
                                'CHEFS WebComponent Version:',
                                'bcew-chefs-embed'
                            ) }
                        </strong>{ ' ' }
                        { CHEFS_EMBED_VERSION }
                    </p>

                    <p>
                        <a
                            href={ documentationUrl }
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            { __(
                                'CHEFS Embed Plugin Documentation',
                                'bcew-chefs-embed'
                            ) }
                        </a>
                    </p>
                </PanelBody>
            </InspectorControls>
            <div { ...useBlockProps() }>
                <ChefsFormPreview formId={ formId } />
            </div>
        </>
    );
};

export default Edit;
