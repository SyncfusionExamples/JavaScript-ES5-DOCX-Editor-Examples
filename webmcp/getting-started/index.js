// Inject required modules
ej.documenteditor.DocumentEditorContainer.Inject(ej.documenteditor.Ribbon);
ej.webmcp.WebMcp.Inject(ej.webmcp.DocumentEditorWebMcp);

// Tools that change or export the document need user approval on browser WebMCP; without onApprove they are hidden.
ej.webmcp.WebMcp.configure({
  onApprove: (request) => window.confirm(`Allow the AI to run "${request.tool}"?`)
});

var container = new ej.documenteditor.DocumentEditorContainer({
    serviceUrl: 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/',
    height: '590px',
    enableToolbar: true,
    toolbarMode: 'Ribbon',
    created: function () {
      container.documentEditorSettings.useClientSideImport = true;
        container.documentEditor.documentName = 'WebMCP Tool Demo';
        //WebMCP Register part
        ej.webmcp.WebMcp.register(container.documentEditor, { name: 'container', allowRawDataRead: true, enabledTools: ej.webmcp.DocumentEditorWebMcp.catalog(container.documentEditor).map(t => t.name) });
    }
});

container.appendTo('#DocumentEditor');

document.title = 'WebMCP Tool Demo - DocumentEditorContainer';
