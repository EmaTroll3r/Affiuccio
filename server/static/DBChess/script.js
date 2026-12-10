var lastObjId = 0;

class Obj {
    constructor(name, type, preview,content,path,move,other) {
        var now = Date.now();
        this.id = now > lastObjId ? now : lastObjId + 1;
        lastObjId = this.id;
        this.name = name;
        this.type = type;
        this.preview = preview || '';
        //this.parent = parent;
        //this.content = content || '<ul type="disc">';
        this.content = content || '';
        //this.contentfolder = [];
        this.path = path;
        this.move = move || '';
        this.other = other || '';
        }
}

class Piece{
    constructor(name, color, position){
        this.id = pieces_id++;
        this.name = name;
        this.color = color;
        this.position = position;
        this.inGame = true;
    }
}

        //  -------- Customizable Settings  -------- //

var defaultFileSystem = [{"id":1706134704175,"name":"White","type":"folder","content":"","path":["root"]},{"id":1706134709399,"name":"Black","type":"folder","content":"","path":["root"]}];
//const dbStructure = `[{"id":1706134704175,"name":"White","type":"folder","content":"","path":["root"]},{"id":1706134709399,"name":"Black","type":"folder","content":"","path":["root"]},{"id":1706277221391,"name":"1.d4","type":"folder","preview":"","content":"","path":["root","Black"]},{"id":1706277237919,"name":"Gambetto Englund","type":"file","preview":"e5","content":"<ul type=\"disc\">e5<br/><ul type=\"disc\"><li>2. dxe5 &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp; Qe7 &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp; //accetta il gambetto -- minacciando Qxe5 e in b4+<br/>3. Nf3  &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp; Nc6 &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp; //difendendo e5 -- attaccando e5<br/>4. Bf4  &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp; Qb4+ &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp; //difendendo e5 --<br/><ul type=\"disc\"><li>5. c3   &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp; Qxb2</li><li>5. Qd2  &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp; Qxb2</li><li>5. Bd2  &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp; Qxb2<br/></li></ul>6. Bc3  &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp; Bb4 &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp; //per mangiare la regina -- inchioda l'alfiere<br/>7. Qd2  &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp; Bxc3 &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp; //difendendo l'alfiere<br/><ul type=\"disc\"><li>8. Nxc3 &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp; Qxa1+<br/><ul type=\"disc\"><li>9. Nb1  &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp; Qxb1+ &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp; //difendendo il re</li><li>9. Qd1  &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp; Qxc3+ &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp; //difendendo il re<br/></li></ul></li><li>8. Qxc3 &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp; Qc1#<br/></ul>","path":["root","Black","1.d4"]}]`;
var backFolderBool = false;
var enableWritingInPathDisplay = true;
const writingBackgroundColor = '#D3D3D3';
const defaultBackgroundColor = '#FFFFFF';
var firstfolderhtmlpage = "/DBChess/";
const dictionaryDigitToChessPiece = {'N':'knight','K':'king','Q':'queen','R':'rook','B':'bishop'}
//const currPage = "file:///C:/Cartella/roba%20di%20ema/scuola/programmazione/Linguaggi/HTML/DBChess/WebSite%20Files/folders";
const currPage = "folders"
var useLocalStorage = false;
var Black = "Black";
var White = "White";
var gistId = '';
var gistToken = '';
var gistFilename = 'dbchess.txt';

        //  -------------------------------------- //



var textarea = null;
var writingActive = false;
var inFile = false;
var pathNameStack = ['root'];
var oppositePathNameStack = pathNameStack;
var selectedObj = null;
var fileSystem = [];
let params = new URLSearchParams(window.location.search);
//let color = params.get('color');
let inputPath = params.get('path');
var oppositeColor;
//var startingInWarning = [];
//var chessBoard = document.getElementById('chessBoard');
var pieces_id = 1;
var chessboardHistory = [];
var incellsOn = [];
var selectedPieceId = null;
var rec = false;
var recMoves = [];
var recAnnotations = {};
//var rechargedPage = true;

var chessPieces = [
    new Piece('R', 0, 'a1'), new Piece('N', 0, 'b1'), new Piece('B', 0, 'c1'), new Piece('Q', 0, 'd1'), new Piece('K', 0, 'e1'), new Piece('B', 0, 'f1'), new Piece('N', 0, 'g1'), new Piece('R', 0, 'h1'), 
    new Piece('R', 1, 'a8'), new Piece('N', 1, 'b8'), new Piece('B', 1, 'c8'), new Piece('Q', 1, 'd8'), new Piece('K', 1, 'e8'), new Piece('B', 1, 'f8'), new Piece('N', 1, 'g8'), new Piece('R', 1, 'h8'), 
    new Piece('P', 0 ,'a2'), new Piece('P', 0 ,'b2'), new Piece('P', 0 ,'c2'), new Piece('P', 0 ,'d2'), new Piece('P', 0 ,'e2'), new Piece('P', 0 ,'f2'), new Piece('P', 0 ,'g2'), new Piece('P', 0 ,'h2'), 
    new Piece('P', 1 ,'a7'), new Piece('P', 1 ,'b7'), new Piece('P', 1 ,'c7'), new Piece('P', 1 ,'d7'), new Piece('P', 1 ,'e7'), new Piece('P', 1 ,'f7'), new Piece('P', 1 ,'g7'), new Piece('P', 1 ,'h7')
];

//var chessPieces = [new Piece('R', 'w', 'a1'), new Piece('N', 'w', 'b1'), new Piece('B', 'w', 'c1'), new Piece('Q', 'w', 'd1'), new Piece('K', 'w', 'e1'), new Piece('B', 'w', 'f1'), new Piece('N', 'w', 'g1'), new Piece('R', 'w', 'h1'), new Piece('P', 'w', 'a2'), new Piece('P', 'w', 'b2'), new Piece('P', 'w', 'c2'), new Piece('P', 'w', 'd2'), new Piece('P', 'w', 'e2'), new Piece('P', 'w', 'f2'), new Piece('P', 'w', 'g2'), new Piece('P', 'w', 'h2'), new Piece('R', 'b', 'a8'), new Piece('N', 'b', 'b8'), new Piece('B', 'b', 'c8'), new Piece('Q', 'b', 'd8'), new Piece('K', 'b', 'e8'), new Piece('B', 'b', 'f8'), new Piece('N', 'b', 'g8'), new Piece('R', 'b', 'h8'), new Piece('P', 'b', 'a7'), new Piece('P', 'b', 'b7'), new Piece('P', 'b', 'c7'), new Piece('P', 'b', 'd7'), new Piece('P', 'b', 'e7'), new Piece('P', 'b', 'f7'), new Piece('P', 'b', 'g7'), new Piece('P', 'b', 'h7')];


//var endOfLoadFileSystemFunction = loadFileSystemFromServer();

if(inputPath){
    // Dividi il path in base al separatore di directory
    let directories = inputPath.split('-');

    // Naviga attraverso le directory
    directories.forEach(directory => {
        // Aggiungi il nome della directory a pathNameStack
        directory = directory.replace(/O_O_O/g, "O-O-O").replace(/O_O/g, "O-O").replace(/\(.*?\)/g, '');
        pathNameStack.push(directory.trim());
    });

    if(pathNameStack[1] == Black)
        oppositeColor = White;
    else if (pathNameStack[1] == White)
        oppositeColor = Black;

}

if (!inputPath)
    window.location.href = firstfolderhtmlpage;
    
//showChessboard(pathNameStack[1]);

var elements = document.querySelectorAll('.folder-icon, .file-icon');



/*
document.body.addEventListener('dblclick', function(e) {
    var element = e.target;
    if (element.classList.contains('folder-icon') || element.classList.contains('file-icon')) {
        e.preventDefault();
    }
});
//*/

//var n = 0;




//document.getElementById('new-file-context').addEventListener('click', createFile);
document.getElementById('import-file-context').addEventListener('click', importFileContent);
//document.getElementById('get-info').addEventListener('click', getinfo);
document.getElementById('new-suggestion-context').addEventListener('click', function() {
    importSuggestion();
});
document.getElementById('rec').addEventListener('click', registerMoves);
document.getElementById('stop-rec').addEventListener('click', stopRegisterMoves);
/*
document.getElementById('new-suggestion-context').addEventListener('click', function() {
    createFolder(1);
});
*/
document.getElementById('new-link-context').addEventListener('click', function() {
    openLinkModal();
});

/*
function getinfo(){
    console.log(fileSystem.find(obj => obj.name === pathNameStack[pathNameStack.length-1] && JSON.stringify(obj.path) === JSON.stringify(pathNameStack.slice(0,pathNameStack.length-1))));

}
*/
function defaultPieces(){
    
}

function registerMoves(){
    document.getElementById('rec').style.display = 'none';
    document.getElementById('stop-rec').style.display = 'block';
    rec = resolveStoragePath(pathNameStack);
    recMoves = [];
    recAnnotations = {};
}

function stopRegisterMoves(){
    document.getElementById('rec').style.display = 'block';
    document.getElementById('stop-rec').style.display = 'none';
    console.log(recMoves.join('-'));
    var pendingAnnotations = recAnnotations;
    if(confirm('Do you want to create ' + recMoves.join('-') + ' ?')){
        var encodedRecMoves = recMoves.map(m => m.replace(/O-O-O/g, 'O_O_O').replace(/O-O/g, 'O_O')).join('-');
        importSuggestion(encodedRecMoves, rec.slice(), false, pendingAnnotations);
    }
    rec = false;
    recMoves = [];
    recAnnotations = {};
    renderAnnotations();
}

function importFileContent() {
    var oldContent = selectedObj.content;
    var newContent = prompt("Incolla qui il contenuto da importare:");
    if(newContent == null || newContent == ""){
        return;
    }
    var confirmSaveOld = confirm("Vuoi salvare il vecchio contenuto negli appunti?");
    if (confirmSaveOld) {
        // Salva il vecchio filesystem negli appunti
        navigator.clipboard.writeText(oldContent).then(function() {
            console.log('Il vecchio contenuto è stato copiato negli appunti');
            showToast('Il vecchio contenuto è stato copiato negli appunti');
        }).catch(function(err) {
            console.error('Errore durante la copia negli appunti: ', err);
        });
    }
    selectedObj.content = newContent;
    saveFileSystemToServer();
    displayFileContent(selectedObj);
}

document.addEventListener('click', hideContextMenu);

document.addEventListener('mousedown', function() {
    incellsOn.forEach(function(pallino) {
        pallino.style.visibility = 'hidden';
    });
    incellsOn = [];
});

function hideContextMenu() {
    var contextMenus = document.getElementsByClassName('context-menu');
    for (var i = 0; i < contextMenus.length; i++) {
        contextMenus[i].classList.remove('show');
    };
}


function createFile() {
    const fileName = prompt("Inserisci il nome del file:");
    if(fileName == null || fileName == ""){
        return;
    }
    const previewName = prompt("Inserisci la preview del file:");
    if(previewName == null || previewName == ""){
        return;
    }
    var file = new Obj(fileName, 'file', previewName,'',resolveStoragePath(pathNameStack));
    fileSystem.push(file);
    saveFileSystemToServer();
    displayFileSystem();
}

function createFolder(type = 0,name = null, preview = null, path = null,needToSave = true, linkTarget = null) {
    if (path == null) {
        path = resolveStoragePath(pathNameStack);
    }
    if(type === 0){     //normal folder
        if(name === null || name === ""){
            name = prompt("Inserisci il nome della cartella:");
            if(name == null || name == ""){    
                return;
            }
        }
        if(preview === null || preview === "")
            preview = prompt("Inserisci la preview del file:");
        
        content = '';
    }
    
    else if(type === 1){       //suggestion folder
        if(name === null || name === ""){
            name = prompt("Inserisci la mossa suggerita:");
            if(name == null || name == ""){    
                return;
            }
        }
        if(preview === null || preview === "")
            preview = prompt("Inserisci la preview del file:");

        content = 'suggestion';
    }

    if(type === 2){     //normal folder created by importSuggestion
        if(name === null || name === ""){
            throw new Error("createFolder: name is null or empty");
        }        
        content = '';
    }

    else if(type === 3){       //suggestion folder created by importSuggestion
        if(name === null || name === ""){
            throw new Error("createFolder: name is null or empty");
        }
        content = 'suggestion';
    }

    else if(type === 4){       //link folder
        
        console.log("create link");
        var targetInput = linkTarget !== null ? linkTarget : name;
        if(targetInput === null || targetInput.trim() === ""){
            return;
        }
        var converted = convertMoves(targetInput);
        content = 'link: ' + converted;
        var resolvedLink = resolveLinkTarget(content, path[1]);
        if(!resolvedLink || !resolvedLink.targetObj){
            showToast('Cartella di destinazione non trovata.');
            return;
        }
        if (JSON.stringify(resolvedLink.fullPath) === JSON.stringify(path)) {
            showToast('Non puoi creare un link verso la stessa cartella.');
            return;
        }
        var moveName = (linkTarget !== null && name && name.trim() !== "") ? name.trim() : resolvedLink.targetObj.name;
        if (fileSystem.some(f => f.type === 'folder' && f.content === content && f.name === moveName && JSON.stringify(f.path) === JSON.stringify(path))) {
            showToast('Un link verso questa destinazione esiste già qui.');
            return;
        }
        name = moveName;
        console.log("content",content);
    }



    for (let i = 0; i < fileSystem.length; i++) {
            if (fileSystem[i].name === name && JSON.stringify(fileSystem[i].path) === JSON.stringify(path)) {
            showToast('Un oggetto con lo stesso nome e percorso esiste già.');
            return;
        }
    }
    var folder = new Obj(name, 'folder' ,preview, content ,path);

    fileSystem.push(folder);
    if(needToSave){
        saveFileSystemToServer();
        displayFileSystem();
    }
}

var linkReturnStack = [];
const COPIED_LINK_STORAGE_KEY = 'dbchess_copied_link';

function convertMoves(moves) {
    if (!moves) return '';
    let input = moves.trim();
    // Supporta URL completi di DBChess (es. .../folders?path=White-e4-e5-Nf3)
    var pathParamMatch = input.match(/[?&]path=([^&#]+)/);
    if (pathParamMatch) {
        try {
            input = decodeURIComponent(pathParamMatch[1]);
        } catch (e) {
            input = pathParamMatch[1];
        }
    }
    let cleaned = input
        .replace(/O-O-O/g, 'O_O_O')
        .replace(/O-O/g, 'O_O')
        .replace(/^(White|Black)\s*:\s*/i, '$1 ')
        .replace(/\d+\.+/g, ' ');
    let pieces = cleaned.split(/[\s\/-]+/).filter(Boolean);
    if (pieces.length > 0 && pieces[0].toLowerCase() === 'root') {
        pieces.shift();
    }
    if (pieces.length > 0) {
        if (pieces[0].toLowerCase() === 'white') pieces[0] = White;
        else if (pieces[0].toLowerCase() === 'black') pieces[0] = Black;
    }
    return pieces.join('-');
}

function resolveLinkTarget(content, baseColor = null) {
    if (!content || !content.startsWith('link:')) return null;
    var raw = content.slice(5).trim().replace(/O-O-O/g, 'O_O_O').replace(/O-O/g, 'O_O');
    if (!raw) return null;
    var parts = raw.split('-').map(item => item.trim().replace(/O_O_O/g, 'O-O-O').replace(/O_O/g, 'O-O')).filter(Boolean);
    if (parts.length === 0) return null;
    var fullPath;
    if (parts[0] === White || parts[0] === Black) {
        fullPath = ['root'].concat(parts);
    } else {
        fullPath = ['root', baseColor || pathNameStack[1]].concat(parts);
    }
    var targetPath = fullPath.slice(0, -1);
    var targetName = fullPath[fullPath.length - 1];
    var targetObj = fileSystem.find(o => o.name === targetName && JSON.stringify(o.path) === JSON.stringify(targetPath));
    return { targetObj: targetObj || null, fullPath: fullPath };
}

function resolveStoragePath(logicalPath) {
    if (!Array.isArray(logicalPath) || logicalPath.length <= 2) {
        return Array.isArray(logicalPath) ? logicalPath.slice() : ['root'];
    }
    var current = logicalPath.slice(0, 2);
    var visited = new Set();
    for (var i = 2; i < logicalPath.length; i++) {
        var step = logicalPath[i];
        var currentJson = JSON.stringify(current);
        var folder = fileSystem.find(o => o.type === 'folder' && o.name === step && JSON.stringify(o.path) === currentJson);
        if (folder && folder.content && folder.content.startsWith('link:')) {
            var resolved = resolveLinkTarget(folder.content, current[1]);
            if (resolved && resolved.targetObj) {
                var targetKey = JSON.stringify(resolved.fullPath);
                if (!visited.has(targetKey)) {
                    visited.add(targetKey);
                    current = resolved.fullPath.slice();
                    continue;
                }
            }
        }
        current.push(step);
    }
    return current;
}

function formatFullPathAsPgn(fullPath, includeColor = false) {
    if (!Array.isArray(fullPath) || fullPath.length < 2) return '';
    var pgnParts = [];
    var movesOnly = fullPath.slice(2);
    for (var i = 0; i < movesOnly.length; i++) {
        if (i % 2 === 0) {
            pgnParts.push((i / 2 + 1) + '. ' + movesOnly[i]);
        } else {
            pgnParts.push(movesOnly[i]);
        }
    }
    var text = pgnParts.join(' ');
    if (includeColor || (pathNameStack.length > 1 && fullPath[1] !== pathNameStack[1])) {
        return fullPath[1] + (text ? ': ' + text : '');
    }
    return text || fullPath[1];
}

function getCopiedLink() {
    try {
        var raw = sessionStorage.getItem(COPIED_LINK_STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
        return null;
    }
}

function copyFolderLink() {
    if (!selectedObj) return;
    var fullPath;
    if (selectedObj.type === 'folder' && selectedObj.content && selectedObj.content.startsWith('link:')) {
        var resolved = resolveLinkTarget(selectedObj.content);
        if (!resolved) return;
        fullPath = resolved.fullPath;
    } else {
        fullPath = selectedObj.path.concat(selectedObj.name);
    }
    var display = formatFullPathAsPgn(fullPath, true);
    var linkStr = fullPath[1] + ' ' + formatFullPathAsPgn(fullPath, false);
    try {
        sessionStorage.setItem(COPIED_LINK_STORAGE_KEY, JSON.stringify({ fullPath: fullPath, linkStr: linkStr.trim(), display: display }));
    } catch (e) {}
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(linkStr.trim()).catch(function() {});
    }
    showToast('Link copiato: ' + display);
}

function followLink(targetFullPath) {
    if (!Array.isArray(targetFullPath) || targetFullPath.length < 2) return;
    linkReturnStack.push({
        jumpedTo: targetFullPath.slice(),
        returnTo: pathNameStack.slice()
    });
    pathNameStack = targetFullPath.slice();
    oppositeColor = pathNameStack[1] === Black ? White : Black;
    syncBoardToPath();
    displayFileSystem();
}

var editingLinkTargetObj = null;

function renderLinkSearchResults(query) {
    var resultsDiv = document.getElementById('link-modal-results');
    if (!resultsDiv) return;
    resultsDiv.innerHTML = '';

    var q = (query || '').trim().toLowerCase();
    var currentPathJson = JSON.stringify(pathNameStack);
    var candidates = [];

    fileSystem.forEach(function(o) {
        if (o.type !== 'folder' || o.path.length < 2) return;
        if (o.content && o.content.startsWith('link:')) return;
        var fullPath = o.path.concat(o.name);
        if (JSON.stringify(fullPath) === currentPathJson) return;
        var pgn = formatFullPathAsPgn(fullPath, fullPath[1] !== pathNameStack[1]);
        var fullPgnWithColor = formatFullPathAsPgn(fullPath, true);
        var preview = o.preview || '';
        var searchable = (fullPgnWithColor + ' ' + preview + ' ' + o.name).toLowerCase();
        if (!q || searchable.includes(q)) {
            candidates.push({
                obj: o,
                fullPath: fullPath,
                label: pgn,
                inputVal: (fullPath[1] === pathNameStack[1] ? '' : fullPath[1] + ' ') + formatFullPathAsPgn(fullPath, false),
                preview: preview,
                sameColor: fullPath[1] === pathNameStack[1]
            });
        }
    });

    // Priorità allo stesso colore corrente e linee con preview o più corte
    candidates.sort(function(a, b) {
        if (a.sameColor !== b.sameColor) return a.sameColor ? -1 : 1;
        return a.fullPath.length - b.fullPath.length;
    });

    var shown = candidates.slice(0, 50);
    if (shown.length === 0) {
        var emptyDiv = document.createElement('div');
        emptyDiv.className = 'link-result-empty';
        emptyDiv.textContent = 'Nessuna cartella trovata nel database.';
        resultsDiv.appendChild(emptyDiv);
        return;
    }

    shown.forEach(function(item) {
        var row = document.createElement('div');
        row.className = 'link-result-item';
        var left = document.createElement('span');
        left.textContent = item.label;
        row.appendChild(left);
        if (item.preview) {
            var right = document.createElement('span');
            right.className = 'link-result-preview';
            right.textContent = item.preview;
            row.appendChild(right);
        }
        row.addEventListener('click', function() {
            var inputEl = document.getElementById('link-modal-input');
            if (inputEl) {
                inputEl.value = item.inputVal.trim();
                inputEl.focus();
            }
        });
        resultsDiv.appendChild(row);
    });
}

function openLinkModal(linkObj = null) {
    var modal = document.getElementById('link-modal');
    var titleEl = document.getElementById('link-modal-title');
    var nameEl = document.getElementById('link-modal-name');
    var inputEl = document.getElementById('link-modal-input');
    var previewEl = document.getElementById('link-modal-preview');
    var copiedBtn = document.getElementById('link-modal-use-copied');

    if (!modal || !inputEl) {
        var fallback = prompt("Inserisci il link:");
        createFolder(4, fallback);
        return;
    }

    editingLinkTargetObj = linkObj;
    titleEl.textContent = linkObj ? 'Modifica Link' : 'Nuovo Link';
    if (linkObj && linkObj.content && linkObj.content.startsWith('link:')) {
        var resolved = resolveLinkTarget(linkObj.content);
        if (nameEl) {
            var isLegacyLongName = linkObj.name && linkObj.name.includes('-') && linkObj.name !== 'O-O' && linkObj.name !== 'O-O-O';
            nameEl.value = isLegacyLongName && resolved && resolved.targetObj ? resolved.targetObj.name : (linkObj.name || '');
        }
        inputEl.value = resolved
            ? ((resolved.fullPath[1] === pathNameStack[1] ? '' : resolved.fullPath[1] + ' ') + formatFullPathAsPgn(resolved.fullPath, false)).trim()
            : linkObj.content.slice(5).trim();
        previewEl.value = linkObj.preview || '';
    } else {
        if (nameEl) nameEl.value = '';
        inputEl.value = '';
        previewEl.value = '';
    }

    var copied = getCopiedLink();
    if (copiedBtn) {
        if (copied && copied.display) {
            copiedBtn.style.display = 'block';
            copiedBtn.textContent = 'Usa link copiato: ' + copied.display;
            copiedBtn.onclick = function() {
                inputEl.value = copied.linkStr;
                renderLinkSearchResults(inputEl.value);
                (nameEl && !nameEl.value.trim() ? nameEl : inputEl).focus();
            };
        } else {
            copiedBtn.style.display = 'none';
        }
    }

    renderLinkSearchResults(inputEl.value);
    modal.style.display = 'flex';
    (nameEl || inputEl).focus();
}

function submitLinkModal() {
    var modal = document.getElementById('link-modal');
    var nameEl = document.getElementById('link-modal-name');
    var inputEl = document.getElementById('link-modal-input');
    var previewEl = document.getElementById('link-modal-preview');
    var moveName = nameEl ? nameEl.value.trim() : '';
    var raw = inputEl ? inputEl.value.trim() : '';
    var customPreview = previewEl ? previewEl.value.trim() : '';
    if (!raw) {
        showToast('Inserisci o seleziona una destinazione per il link.');
        return;
    }

    var effectivePath = resolveStoragePath(pathNameStack);
    var converted = convertMoves(raw);
    var newContent = 'link: ' + converted;
    var resolved = resolveLinkTarget(newContent, effectivePath[1]);
    if (!resolved || !resolved.targetObj) {
        showToast('Cartella di destinazione non trovata.');
        return;
    }
    if (JSON.stringify(resolved.fullPath) === JSON.stringify(effectivePath)) {
        showToast('Non puoi creare un link verso la stessa cartella.');
        return;
    }
    var finalName = moveName || resolved.targetObj.name;

    if (editingLinkTargetObj) {
        editingLinkTargetObj.name = finalName;
        editingLinkTargetObj.content = newContent;
        editingLinkTargetObj.preview = customPreview;
        editingLinkTargetObj = null;
        if (modal) modal.style.display = 'none';
        saveFileSystemToServer();
        displayFileSystem();
    } else {
        if (modal) modal.style.display = 'none';
        createFolder(4, finalName, customPreview || null, effectivePath, true, raw);
    }
}

(function initLinkModal() {
    var modal = document.getElementById('link-modal');
    var nameEl = document.getElementById('link-modal-name');
    var inputEl = document.getElementById('link-modal-input');
    var btnCancel = document.getElementById('link-modal-cancel');
    var btnConfirm = document.getElementById('link-modal-confirm');
    if (!modal || !inputEl || !btnCancel || !btnConfirm) return;

    function closeModal() {
        editingLinkTargetObj = null;
        modal.style.display = 'none';
    }

    btnCancel.addEventListener('click', closeModal);
    btnConfirm.addEventListener('click', submitLinkModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) closeModal();
    });
    inputEl.addEventListener('input', function() {
        renderLinkSearchResults(inputEl.value);
    });
    var handleKeydown = function(e) {
        if (e.key === 'Escape') closeModal();
        else if (e.key === 'Enter') {
            e.preventDefault();
            submitLinkModal();
        }
    };
    inputEl.addEventListener('keydown', handleKeydown);
    if (nameEl) nameEl.addEventListener('keydown', handleKeydown);
})();

let moves = "1. e4 e5 2. Nf3";
console.log(convertMoves(moves));  // Stampa: "e4-e5-Nf3"

function addBackButtonIfNecessary() {
    if (!backFolderBool) {
        var backButton = document.createElement('div');
        backButton.id = 'back-button';
        backButton.onclick = goBack;
        backButton.innerHTML = '</br></br>';

        var folderView = document.getElementById('folder-view');
        document.body.insertBefore(backButton, folderView);
        var folderView = document.getElementById('folder-view');
        // folderView.style.marginTop = '40px';
        // folderView.style.marginLeft = '30px';
        
    }
}

document.getElementById('delete-context').addEventListener('click', deleteObj)
document.getElementById('submenu-export-pgn').addEventListener('click', exportPGN);
document.getElementById('file-export-pgn').addEventListener('click', exportPGN);
//document.getElementById('import-suggestion').addEventListener('click', importSuggestion);
document.getElementById('file-delete-context').addEventListener('click', deleteObj);
document.getElementById('file-rename-context').addEventListener('click', renameObj);
document.getElementById('file-copy-link').addEventListener('click', copyFolderLink);
document.getElementById('file-edit-link').addEventListener('click', function() {
    if (selectedObj && selectedObj.content && selectedObj.content.startsWith('link:')) {
        openLinkModal(selectedObj);
    }
});
document.getElementById('rename-context').addEventListener('click', renameObj);
document.getElementById('submenu-import-pgn').addEventListener('click', importPGN);
document.getElementById('submenu-lichess-user').addEventListener('click', setLichessNickname);
document.getElementById('submenu-import-last-lichess').addEventListener('click', importLastLichessGame);

const LICHESS_NICK_STORAGE_KEY = 'dbchess_lichess_nickname';

function getLichessNickname() {
    try {
        return (localStorage.getItem(LICHESS_NICK_STORAGE_KEY) || '').trim();
    } catch (e) {
        return '';
    }
}

function updateLichessNicknameLabel() {
    var el = document.getElementById('submenu-lichess-user');
    if (!el) return;
    var nick = getLichessNickname();
    el.textContent = nick ? ('Lichess Nickname (' + nick + ')') : 'Lichess Nickname';
}

function setLichessNickname() {
    var current = getLichessNickname();
    var nick = prompt("Inserisci il tuo nickname Lichess:", current);
    if (nick === null) {
        return null;
    }
    nick = nick.trim();
    try {
        if (nick) {
            localStorage.setItem(LICHESS_NICK_STORAGE_KEY, nick);
            showToast('Nickname Lichess salvato: ' + nick);
        } else {
            localStorage.removeItem(LICHESS_NICK_STORAGE_KEY);
            showToast('Nickname Lichess rimosso');
        }
    } catch (e) {
        console.error(e);
    }
    updateLichessNicknameLabel();
    return nick;
}

updateLichessNicknameLabel();

(function initPgnModal() {
    var modal = document.getElementById('pgn-modal');
    var textarea = document.getElementById('pgn-modal-textarea');
    var btnCancel = document.getElementById('pgn-modal-cancel');
    var btnConfirm = document.getElementById('pgn-modal-confirm');
    if (!modal || !textarea || !btnCancel || !btnConfirm) return;

    function closeModal() {
        modal.style.display = 'none';
    }

    btnCancel.addEventListener('click', closeModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) closeModal();
    });
    btnConfirm.addEventListener('click', function() {
        var value = textarea.value;
        closeModal();
        handleImportPgnInput(value);
    });
    textarea.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            var value = textarea.value;
            closeModal();
            handleImportPgnInput(value);
        }
    });
})();

async function getLichessPGN(gameId) {
    const url = `https://lichess.org/game/export/${encodeURIComponent(gameId)}?tags=true&clocks=false&evals=false&opening=false`;
    console.log("url", url);
    try {
        const response = await fetch(url, { headers: { 'Accept': 'application/x-chess-pgn' } });
        if (!response.ok) {
            showToast('Errore nel recupero della partita Lichess (HTTP ' + response.status + ')');
            return null;
        }
        var pgn = (await response.text()).trim();
        console.log("pgn", pgn);
        return pgn;
    } catch (error) {
        console.error(error);
        showToast('Errore di rete durante il recupero da Lichess');
        return null;
    }
}

async function getLastLichessGamePGN(username) {
    const url = `https://lichess.org/api/games/user/${encodeURIComponent(username)}?max=1&tags=true&clocks=false&evals=false&opening=false`;
    console.log("url", url);
    try {
        const response = await fetch(url, { headers: { 'Accept': 'application/x-chess-pgn' } });
        if (response.status === 404) {
            showToast('Utente Lichess non trovato: ' + username);
            return null;
        }
        if (!response.ok) {
            showToast('Errore Lichess (HTTP ' + response.status + ')');
            return null;
        }
        var pgn = (await response.text()).trim();
        if (!pgn) {
            showToast('Nessuna partita trovata per ' + username);
            return null;
        }
        return pgn;
    } catch (error) {
        console.error(error);
        showToast('Errore di rete durante il recupero da Lichess');
        return null;
    }
}

async function importLastLichessGame() {
    var nick = getLichessNickname();
    if (!nick) {
        nick = setLichessNickname();
        if (!nick) return;
    }
    showToast('Recupero ultima partita di ' + nick + '...');
    var pgn = await getLastLichessGamePGN(nick);
    if (pgn) {
        processPGN(pgn);
    }
}

function importPGN() {
    var modal = document.getElementById('pgn-modal');
    var textarea = document.getElementById('pgn-modal-textarea');
    if (modal && textarea) {
        textarea.value = '';
        modal.style.display = 'flex';
        textarea.focus();
    } else {
        var pgn = prompt("Incolla qui il PGN o il link/ID Lichess:");
        handleImportPgnInput(pgn);
    }
}

function handleImportPgnInput(pgn) {
    if (pgn == null) return;
    pgn = pgn.trim();
    if (pgn === "") return;

    const lichessUrlMatch = pgn.match(/^https?:\/\/(?:www\.)?lichess\.org\/(?:game\/(?:export\/)?)?([0-9a-zA-Z]{8})/);
    const isGameId = /^[0-9a-zA-Z]{8,12}$/.test(pgn);

    if (lichessUrlMatch && !/\n/.test(pgn)) {
        getLichessPGN(lichessUrlMatch[1]).then(fetched => {
            if (fetched) processPGN(fetched);
        });
    } else if (isGameId) {
        getLichessPGN(pgn.slice(0, 8)).then(fetched => {
            if (fetched) processPGN(fetched);
        });
    } else {
        processPGN(pgn);
    }
}

function extractPgnTags(pgn) {
    var tags = {};
    var tagRegex = /\[([A-Za-z0-9_]+)\s+"((?:\\.|[^"\\])*)"\]/g;
    var match;
    while ((match = tagRegex.exec(pgn)) !== null) {
        tags[match[1]] = match[2];
    }
    return tags;
}

function stripParenthesizedVariations(text) {
    var result = '';
    var depth = 0;
    for (var i = 0; i < text.length; i++) {
        if (text[i] === '(') {
            depth++;
        } else if (text[i] === ')') {
            if (depth > 0) depth--;
        } else if (depth === 0) {
            result += text[i];
        }
    }
    return result;
}

function parsePgnMoves(pgn) {
    if (!pgn) return [];
    var text = pgn.toString();
    // 1. Rimuovi righe di tag PGN [Event "..."]
    text = text.replace(/^\s*\[[A-Za-z0-9_]+\s+"(?:\\.|[^"\\])*"\]\s*$/gm, ' ');
    // 2. Rimuovi commenti/annotazioni tra graffe { ... } (inclusi [%clk], [%eval], aperture, ecc.)
    text = text.replace(/\{[^}]*\}/g, ' ');
    // 3. Rimuovi eventuali tag PGN rimasti su una sola riga
    text = text.replace(/\[[A-Za-z0-9_]+\s+"(?:\\.|[^"\\])*"\]/g, ' ');
    // 4. Rimuovi commenti fino a fine riga ; ...
    text = text.replace(/;[^\r\n]*/g, ' ');
    // 5. Rimuovi varianti tra parentesi ( ... ), anche annidate
    text = stripParenthesizedVariations(text);
    // 6. Rimuovi annotazioni NAG ($1, $2, ...)
    text = text.replace(/\$\d+/g, ' ');
    // 7. Rimuovi numeri di mossa (1., 1..., 14.)
    text = text.replace(/\d+\.+/g, ' ');
    // 8. Rimuovi risultati finali (1-0, 0-1, 1/2-1/2, *)
    text = text.replace(/(?:^|\s)(?:1-0|0-1|1\/2-1\/2|\*)(?=\s|$)/g, ' ');
    // 9. Normalizza arrocchi scritti con zeri (0-0-0 / 0-0)
    text = text.replace(/(^|\s)0-0-0([+#!?]*)(?=\s|$)/g, '$1O-O-O$2');
    text = text.replace(/(^|\s)0-0([+#!?]*)(?=\s|$)/g, '$1O-O$2');

    return text.trim().split(/\s+/)
        .map(mossa => mossa.replace(/[!?]+$/g, ''))
        .filter(mossa => mossa !== '' && mossa !== '...');
}

function processPGN(pgn) {
    if (!pgn) {
        showToast('PGN vuoto o non valido');
        return;
    }

    var tags = extractPgnTags(pgn);
    var moves = parsePgnMoves(pgn);
    if (moves.length === 0) {
        showToast('Nessuna mossa valida trovata nel PGN');
        return;
    }

    var targetColor = pathNameStack[1];
    var savedNick = getLichessNickname();
    if (savedNick) {
        if (tags.White && tags.White.toLowerCase() === savedNick.toLowerCase()) {
            targetColor = White;
        } else if (tags.Black && tags.Black.toLowerCase() === savedNick.toLowerCase()) {
            targetColor = Black;
        }
    }

    var currentPath = ["root", targetColor];
    var matchedCount = 0;
    for (var i = 0; i < moves.length; i++) {
        var jsonPath = JSON.stringify(currentPath);
        var move = moves[i];
        var cleanMove = move.replace(/[+#]/g, '');
        var existing = fileSystem.find(element => element.name === move && JSON.stringify(element.path) === jsonPath)
            || fileSystem.find(element => element.name.replace(/[\[\]*]/g, '') === move && JSON.stringify(element.path) === jsonPath)
            || fileSystem.find(element => element.name.replace(/[\[\]*+#]/g, '') === cleanMove && JSON.stringify(element.path) === jsonPath);
        if (existing) {
            currentPath.push(existing.name);
            matchedCount = i + 1;
        } else {
            break;
        }
    }

    var remainingMoves = moves.slice(matchedCount);
    if (remainingMoves.length === 0) {
        showToast("Partita già presente nel database (" + targetColor + ")");
        return;
    }

    var fromLine = currentPath.length > 2 ? currentPath.slice(2).join('-') : targetColor;
    showToast("Importata in " + targetColor + " da " + fromLine + " <br> Prima nuova cartella: " + remainingMoves[0]);
    var encodedRemaining = remainingMoves.map(m => m.replace(/O-O-O/g, 'O_O_O').replace(/O-O/g, 'O_O')).join('-');
    importSuggestion(encodedRemaining, currentPath, true);
}




function exportPGN() {
    var pgn = '';
    var control = false
    if(selectedObj){
        pathNameStack.push(selectedObj.name);
        control = true;
    }
    pathNameStack.slice(2).forEach((element, index) => {
        //console.log("element",element,index);
        if(index % 2 === 0)
            pgn += (index/2 + 1).toString() + '. ' + element + ' ';
        else
            pgn += element + ' ';
    });
    if(control)
        pathNameStack.pop();
    pgn = pgn.trim();

    navigator.clipboard.writeText(pgn).then(function() {
        console.log('PGN è stato copiato negli appunti');
        showToast('PGN copiato negli appunti');
    }).catch(function(err) {
        console.error('Errore durante la copia negli appunti: ', err);
    });
    //console.log("pgn",pgn);
    return pgn;
}

function importSuggestion(content = null, path = null, silent = false, pendingAnnotations = null) {
    //var n=1;
    var preview = null;
    var match = null;
    if (path == null){
        var path = resolveStoragePath(pathNameStack);
    }

    if(path[1] === White){
        var n=path.length+1;
    }else{
        var n=path.length;
    }

    if(content == null){
        console.log("inc")
        content = prompt("Incolla qui la serie di mosse suggerite:");
    }
    if(content == null || content == ""){
        return;
    }
    var contentArray = content.split('-');
    //console.log("contentArray", contentArray);
    contentArray.forEach(obj => {
        try{
            preview = null;
            if(obj.includes('(') && obj.includes(')')){
                match = obj.match(/\(([^)]+)\)/);
                preview = match ? match[1] : '';
                preview = preview.trim();
                obj = obj.replace(/\s*\([^)]*\)\s*/g, '').trim();
            }
            obj = obj.replace(/O_O_O/g, "O-O-O").replace(/O_O/g, "O-O");
            //console.log("obj", n%2,obj,preview,path);
            createFolder((n%2)+2,obj,preview,path.slice(),false);
            if (pendingAnnotations) {
                var fullPathKey = JSON.stringify(path.concat(obj));
                var ann = pendingAnnotations[fullPathKey];
                if (ann && ((ann.arrows && ann.arrows.length > 0) || (ann.squares && ann.squares.length > 0))) {
                    var targetFolder = fileSystem.find(f => f.name === obj && JSON.stringify(f.path) === JSON.stringify(path));
                    if (targetFolder) {
                        targetFolder.annotations = ann;
                    }
                }
            }
            path.push(obj);
            n++;
        }catch(e){
            showToast(e);
        }
    });
    saveFileSystemToServer(silent);
    displayFileSystem();
}

function renameObj() {
    var newName = prompt("Inserisci il nuovo nome:", selectedObj.name);
    if(newName == null || newName.trim() === ""){    
        return;
    }
    newName = newName.trim();
    const oldName = selectedObj.name;
    if (newName === oldName) {
        return;
    }
    const parentPathJson = JSON.stringify(selectedObj.path);
    if (fileSystem.some(obj => obj !== selectedObj && obj.name === newName && JSON.stringify(obj.path) === parentPathJson)) {
        showToast('Un oggetto con lo stesso nome e percorso esiste già.');
        return;
    }
    const oldPath = selectedObj.path.concat(oldName);
    const newPath = selectedObj.path.concat(newName);
    selectedObj.name = newName;
    updatePaths(oldPath, newPath);
    if (isSubPath(oldPath, pathNameStack)) {
        pathNameStack = newPath.concat(pathNameStack.slice(oldPath.length));
    }
    saveFileSystemToServer();
    displayFileSystem();
}

function updatePaths(oldPath, newPath) {
    fileSystem.forEach(obj => {
        if (isSubPath(oldPath, obj.path)) {
            obj.path = newPath.concat(obj.path.slice(oldPath.length));
        }
        if (obj.type === 'folder' && obj.content && obj.content.startsWith('link:')) {
            var resolved = resolveLinkTarget(obj.content);
            if (resolved && isSubPath(oldPath, resolved.fullPath)) {
                var updatedFull = newPath.concat(resolved.fullPath.slice(oldPath.length));
                var raw = obj.content.slice(5).trim();
                var hasColorPrefix = raw.startsWith(White + '-') || raw.startsWith(Black + '-');
                var sliceStart = hasColorPrefix ? 1 : 2;
                var encoded = updatedFull.slice(sliceStart).map(m => m.replace(/O-O-O/g, 'O_O_O').replace(/O-O/g, 'O_O')).join('-');
                obj.content = 'link: ' + encoded;
            }
        }
    });
}

function deleteObj() {
    if (selectedObj.type === "folder") {
        var folderPath = selectedObj.path.concat(selectedObj.name);
        fileSystem = fileSystem.filter(obj => {
            // Controlla se l'oggetto è la cartella stessa o se è contenuto nella cartella
            return obj !== selectedObj && !isSubPath(folderPath, obj.path);
        });
    } else {
        fileSystem = fileSystem.filter(obj => obj !== selectedObj);
    }
    saveFileSystemToServer();
    displayFileSystem();
}

function isSubPath(parentPath, childPath) {
    if (childPath.length < parentPath.length) {
        return false;
    }
    for (var i = 0; i < parentPath.length; i++) {
        if (parentPath[i] !== childPath[i]) {
            return false;
        }
    }
    return true;
}

function convertTextareaContentToHtml(content) {
    var newContent = '<ul type="disc">';
    stars = 0;
    maxstars = stars;
    try{
        for(let i = 0; i < content.length; i++) {
            if(content[i] === '*'){
                if(content[i+1] === '\n'){
                    newContent += '</li></ul>';
                    i++;
                    if(content[i+1] === '\n'){
                        newContent += '</li><li>';
                        i++;
                    }
                }
                else
                    newContent += '<ul type="disc"><li>';
            }
            else if(content[i] === '\n')
                if(content[i+1] === '\n'){
                    newContent += '</li><li>';
                    i++;
                }
                else
                    newContent += '<br/>';
            else if(content[i] === '@' && content[i+1] === '\n') {
                newContent += '<br>';
                i++;
                if(content[i+1] === '\n'){
                    newContent += '</li><li>';
                    i++;
                }
            }
            else if(content[i] === '\\' && content[i+1] === 't') {
                //newContent += '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;';
                newContent += '&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;';
                i++;
            }
            else
                newContent += content[i];
        }
    }catch(e){
    }
    newContent += '</ul>';
    return newContent;
}

function convertHtmlToTextarea(htmlContent) {
    var textContent = '';
    textContent = htmlContent.replace(/<ul type="disc"><li>/g, '*');
    
    textContent = textContent.replace(/<\/li><\/ul><\/li><li>/g, '*\n\n');

    textContent = textContent.replace(/<br><\/li><li>/g, '@\n\n');
    
    textContent = textContent.replace(/<ul type="disc">/g, '');
    textContent = textContent.replace(/<\/li><li>/g, '\n\n');
    textContent = textContent.replace(/<\/li><\/ul>/g, '*\n');
    textContent = textContent.replace(/<\/ul>/g, '');
    textContent = textContent.replace(/<br\/>/g, '\n');
    textContent = textContent.replace(/<br>/g, '@\n');
    textContent = textContent.replace(/(&ensp;){8}/g, '\\t');
    return textContent;
}

//var a = 'linea0\nlinea0\n*linea1\nlinea1\n*linea2\nlinea2\n*\nlinea1\n*\nlinea0\nlinea0\n*linea1\n\nlinea1\n*\nlinea0\n';
//console.log(convertTextareaContentToHtml(a));

function showFolderContextMenu(x, y) {
    var contextMenu = document.getElementById('file-context-menu');
    var isSelectedLink = Boolean(selectedObj && selectedObj.content && selectedObj.content.startsWith('link:'));
    var editLinkEl = document.getElementById('file-edit-link');
    var renameEl = document.getElementById('file-rename-context');
    if (editLinkEl) editLinkEl.style.display = isSelectedLink ? 'block' : 'none';
    if (renameEl) renameEl.style.display = isSelectedLink ? 'none' : 'block';
    //var contextMenu = document.getElementById('folder-context-menu');
    contextMenu.style.top = y + 'px';
    contextMenu.style.left = x + 'px';
    contextMenu.classList.add('show');
}

function showFileContextMenu(x, y) {
    var contextMenu = document.getElementById('file-context-menu');
    contextMenu.style.top = y + 'px';
    contextMenu.style.left = x + 'px';
    contextMenu.classList.add('show');
}

/*
try {
    var advancedContext = document.getElementById('advanced-context');
    var submenu = document.getElementById('advanced-submenu');
    var timeoutId;

    advancedContext.addEventListener('mouseenter', function() {
        clearTimeout(timeoutId); // Annulla qualsiasi timeout esistente
        submenu.style.display = 'block';
        submenu.style.top = advancedContext.offsetTop + 'px'; // Posiziona il sottomenu in corrispondenza della riga "Advanced"
        submenu.style.left = advancedContext.offsetLeft + advancedContext.offsetWidth + 'px'; // Posiziona il sottomenu a destra dell'elemento "Advanced"
    });


    submenu.addEventListener('mouseleave', function() {
        // Inizia un timeout per nascondere il sottomenu
        timeoutId = setTimeout(function() {
            submenu.style.display = 'none';
        }, 100); // Ritardo di 500 millisecondi
    });

    submenu.addEventListener('mouseenter', function() {
        clearTimeout(timeoutId); // Annulla il timeout se il mouse ritorna sul sottomenu
    });

    var submenuItems = submenu.getElementsByTagName('div');

    for (var i = 0; i < submenuItems.length; i++) {
        submenuItems[i].addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#f0f0f0'; // Cambia il colore di sfondo quando il mouse entra
        });

        submenuItems[i].addEventListener('mouseleave', function() {
            this.style.backgroundColor = ''; // Rimuove il colore di sfondo quando il mouse esce
        });

        submenuItems[i].addEventListener('click', function() {
            console.log('Hai cliccato su ' + this.textContent); // Stampa il testo dell'elemento cliccato
        });
    }

} catch (error) {
    console.error("Si è verificato un errore: ", error);
}
*/

var advancedContext = document.getElementById('advanced-context');
var submenu = document.getElementById('advanced-submenu');
var parent = advancedContext.offsetParent;
var padding = 10;
var timeoutId;

advancedContext.addEventListener('mouseenter', function() {
    clearTimeout(timeoutId); // Annulla il timeout se esiste
    var position = advancedContext.getBoundingClientRect();
    submenu.style.display = 'block';
    submenu.style.top = (position.top) + 'px';
    submenu.style.left = (position.left + advancedContext.offsetWidth + padding) + 'px';
});

advancedContext.addEventListener('mouseleave', function(e) {
    if (!submenu.contains(e.relatedTarget)) {
        timeoutId = setTimeout(function() {
            submenu.style.display = 'none';
        }, 100); // Imposta un timeout di 100 ms
    }
    document.addEventListener('click', function() {
        submenu.style.display = 'none';
    });
});

submenu.addEventListener('mouseleave', function() {
    timeoutId = setTimeout(function() {
        submenu.style.display = 'none';
    }, 100); // Imposta un timeout di 100 ms
    document.addEventListener('click', function() {
        submenu.style.display = 'none';
    });
});


submenu.addEventListener('mouseenter', function() {
    clearTimeout(timeoutId); // Annulla il timeout se esiste
    submenu.style.display = 'block';
    selectedPieceId = null;

});


document.getElementById('export-structure').addEventListener('click', function() {
    exportStructure();
});

document.getElementById('import-structure').addEventListener('click', function() {
    importStructure();
});

/*
document.getElementById('db-import-structure').addEventListener('click', function() {
    importStructure(dbStructure.slice());
});
*/

function importStructure(structure = null) {
    var oldFileSystemString = JSON.stringify(fileSystem);
    try{
        if (structure)
            var fileSystemString = structure;
        else
            var fileSystemString = prompt("Incolla qui il FileSystemString:");
        if(fileSystemString == null || fileSystemString == ""){
            throw new Error("empty filesystemString");
        }
        var confirmImport = confirm("Sei sicuro di voler sovrascrivere il filesystem corrente?");
        if (confirmImport) {
            var confirmSaveOld = confirm("Vuoi salvare il vecchio filesystem negli appunti?");
            if (confirmSaveOld) {
                // Salva il vecchio filesystem negli appunti
                navigator.clipboard.writeText(oldFileSystemString).then(function() {
                    console.log('Il vecchio FileSystemString è stato copiato negli appunti');
                    showToast('Il vecchio FileSystemString è stato copiato negli appunti');
                }).catch(function(err) {
                    console.error('Errore durante la copia negli appunti: ', err);
                });
            }


            // Sovrascrive il filesystem
            fileSystem = JSON.parse(fileSystemString);
            if(fileSystem.length === 0){
                fileSystem = defaultFileSystem;
            }
            saveFileSystemToServer();
            displayFileSystem();
        }
    }catch(e){
        console.error(e);
        showToast("Errore durante l'importazione");
        fileSystem = JSON.parse(oldFileSystemString);
        showToast("Old filesystem ripristinated");
    }
}

function exportStructure() {
    var fileSystemString = JSON.stringify(fileSystem);

    navigator.clipboard.writeText(fileSystemString).then(function() {
        console.log('FileSystemString è stato copiato negli appunti');
        showToast('FileSystemString è stato copiato negli appunti');
    }).catch(function(err) {
        console.error('Errore durante la copia negli appunti: ', err);
    });
}

function showToast(message) {
    var toast = document.createElement('div');
    toast.className = 'toast';
    // toast.textContent = message;
    toast.innerHTML = message;
    document.body.appendChild(toast);

    setTimeout(function() {
        toast.classList.add('visible');
    }, 100);

    setTimeout(function() {
        toast.classList.remove('visible');
        setTimeout(function() {
            document.body.removeChild(toast);
        }, 500);
    }, 3000);
}

function showWritingContextMenu(x, y) {
    var contextMenu = document.getElementById('writing-context-menu');
    contextMenu.style.top = y + 'px';
    contextMenu.style.left = x + 'px';
    contextMenu.classList.add('show');
}


function showInFileContextMenu(x, y) {
    var contextMenu = document.getElementById('in-file-context-menu');
    contextMenu.style.top = y + 'px';
    contextMenu.style.left = x + 'px';
    contextMenu.classList.add('show');
}

function showEmptySpaceContextMenu(x, y) {
    var contextMenu = document.getElementById('empty-space-context-menu');
    contextMenu.style.top = y + 'px';
    contextMenu.style.left = x + 'px';
    contextMenu.classList.add('show');
}


document.getElementById('new-folder-context').addEventListener('click', function() {
    createFolder();
});



document.getElementById('re-preview-context').addEventListener('click', function() {
    changePreview();
});


function changePreview() {
    const newPreview = prompt("Inserisci la nuova preview:", selectedObj.preview);
    if((newPreview == null || newPreview == "") && selectedObj.type === 'file'){    
        return;
    }
    selectedObj.preview = newPreview;
    
    saveFileSystemToServer();
    displayFileSystem();
}


document.addEventListener('contextmenu', function(e) {
    if (e.target.closest('#pgn-modal, #link-modal')) return;
    if (e.target.closest('#chess-board-wrapper')) {
        e.preventDefault();
        hideContextMenu();
        return;
    }
    e.preventDefault();
    const target = e.target.closest('.file-icon, .folder-icon, .folder-icon-white, .folder-icon-black');    
    hideContextMenu();
    if(pathNameStack.length > 1){
        if (target) {
            //targetName = target.textContent;
            //targetName = target.firstChild.textContent;
            //targetName = target.getElementsByClassName('file-name')[0].textContent;
            var fileNameElement = target.getElementsByClassName('name')[0];
            var targetName;
            if (fileNameElement) {
                targetName = fileNameElement.textContent;
            } else {
                targetName = target.textContent;
            }
            
            if(!isNaN(targetName[0]) && targetName[1] === '.')
                targetName = targetName.slice(3)
            else if(!isNaN(targetName[0]) && !isNaN(targetName[1]) && targetName[2] === '.')
                targetName = targetName.slice(4)
            


            targetPath = JSON.stringify(resolveStoragePath(pathNameStack));

            //console.log("target name", targetName);
            //console.log("target path", targetPath);

            var lookupName = target.dataset.objName || targetName;
            selectedObj = fileSystem.find(obj => obj.name === lookupName && JSON.stringify(obj.path) === targetPath);
            if (!selectedObj && target.dataset.objId) {
                selectedObj = fileSystem.find(obj => String(obj.id) === target.dataset.objId && JSON.stringify(obj.path) === targetPath);
            }
            
            if (selectedObj) {
                console.log('Object found:', selectedObj);
            } else {
                console.log('Object not found');
                return;
            }
            // Se l'elemento è una cartella o un file, mostra il menu contestuale della cartella
            
            if (selectedObj.type === 'folder') {
                showFolderContextMenu(e.clientX, e.clientY);
            }else if (selectedObj.type === 'file') {
                showFileContextMenu(e.clientX, e.clientY);
            }
            /*
            var contextMenu = document.getElementById('empty-space-context-menu');
            contextMenu.classList.remove('show');

            var folderContextMenu = document.getElementById('in-file-context-menu');
            folderContextMenu.classList.remove('show');
            */
        } else {
            hideContextMenu();
            if (!inFile) {
                // Altrimenti, mostra il menu contestuale per creare nuovi file o cartelle
                showEmptySpaceContextMenu(e.clientX, e.clientY);
                //var folderContextMenu = document.getElementById('in-file-context-menu');
                //folderContextMenu.classList.remove('show');
            }else{
                
                if (writingActive) {
                    showWritingContextMenu(e.clientX, e.clientY);
                }
                else{
                    showInFileContextMenu(e.clientX, e.clientY);
                }
                //var folderContextMenu = document.getElementById('empty-space-context-menu');
                //folderContextMenu.classList.remove('show');
            }

            //var folderContextMenu = document.getElementById('folder-context-menu');
            //folderContextMenu.classList.remove('show');
            
            
            
        }
    }
});





function displayFileSystem() {
    var shownObjs = [];
    history.pushState(null, null, currPage + "?path=" + encodeURIComponent(pathNameStack.slice(1).join('/').replace(/O-O-O/g, "O_O_O").replace(/O-O/g, "O_O").replace(/\//g, '-')));
    displayPath();
    const fileSystemDiv = document.getElementById('folder-view');
    let fragment = document.createDocumentFragment();
    fileSystemDiv.innerHTML = '';
    if(backFolderBool){
        // Se non siamo nella root, aggiungiamo la "backfolder"
        if (pathNameStack.length > 2) {
            const backFolderDiv = document.createElement('div');
            //if ((pathNameStack.length + n) % 2 === 0) {
            if (pathNameStack.length % 2 === 0) {
                backFolderDiv.className = 'back-folder-icon-white';
            }else {
                backFolderDiv.className = 'back-folder-icon-black';
            }

            backFolderDiv.addEventListener('click', () => {
                goBack();
                /*
                pathNameStack.pop();
                displayFileSystem();
                */
            });

            fragment.appendChild(backFolderDiv);
        }
    }else{
            var backButton = document.getElementById('back-button');
            if (pathNameStack.length > 1) {
                backButton.style.display = 'block';
            }else{
                backButton.style.display = 'none';
            }
    }
    calcOppositePathNameStack();
    var effectivePath = resolveStoragePath(pathNameStack);
    var effectivePathJson = JSON.stringify(effectivePath);
    var effectiveOppositePath = resolveStoragePath(oppositePathNameStack);
    var effectiveOppositePathJson = JSON.stringify(effectiveOppositePath);
    fileSystem.forEach(obj => {
        if (JSON.stringify(obj.path) === effectivePathJson) {
            const originalObj = obj;
            let isLink = obj.type === 'folder' && obj.content && obj.content.startsWith('link:');
            let linkTargetPath = null;
            let resolvedTargetObj = null;
            if (isLink) {
                let resolved = resolveLinkTarget(obj.content, effectivePath[1]);
                if (resolved && resolved.targetObj) {
                    resolvedTargetObj = resolved.targetObj;
                    linkTargetPath = resolved.fullPath;
                }
            }

            var isLegacyLinkName = isLink && originalObj.name.includes('-') && originalObj.name !== 'O-O' && originalObj.name !== 'O-O-O';
            var displayMoveName = (isLegacyLinkName && resolvedTargetObj) ? resolvedTargetObj.name : originalObj.name;
            var isOwnTurnMove = (pathNameStack[1] === White && pathNameStack.length % 2 === 0) || (pathNameStack[1] === Black && pathNameStack.length % 2 === 1);
            var treatAsSuggestion = originalObj.content === 'suggestion' || (isLink && isOwnTurnMove);

            const objDiv = document.createElement('div');
            objDiv.dataset.objId = originalObj.id;
            objDiv.dataset.objName = originalObj.name;
            const nameDiv = document.createElement('div');
            const previewDiv = document.createElement('div');
            previewDiv.textContent = originalObj.preview || (resolvedTargetObj ? resolvedTargetObj.preview : '') || (isLink && !linkTargetPath ? '(link non trovato)' : '');

            if(pathNameStack.length % 2 === 0)
                nameDiv.textContent = (pathNameStack.length/2).toString() + '. ' + displayMoveName;
            else
                nameDiv.textContent = displayMoveName;

            if (originalObj.type === 'file') {
                objDiv.className = 'file-icon';
                nameDiv.className = 'name file-name';
                previewDiv.className = 'file-preview';
                objDiv.addEventListener('click', function() {
                    inFile = true;
                    selectedObj = originalObj;
                    pathNameStack.push(originalObj.name);
                    displayFileContent(originalObj);
                });

            } else if (originalObj.type === 'folder') {

                if (pathNameStack.length === 1 && originalObj.name === White) {
                    objDiv.className = 'folder-special-white';
                }
                else if (pathNameStack.length === 1 && originalObj.name === Black) {
                    objDiv.className = 'folder-special-black';
                }else{
                    var objclass = 'folder-icon';
                    if(pathNameStack.length % 2 === 0){
                        objclass += '-white';
                    }else{
                        objclass += '-black';
                    }
                    if (treatAsSuggestion){
                        objclass += ' suggestion-icon-';

                        var firstchar = displayMoveName[0];
                        if(!isNaN(firstchar)){
                            var indice = displayMoveName.indexOf(" ");
                            if (indice !== -1) {
                                firstchar = displayMoveName[indice + 1];
                            } else {
                                indice = displayMoveName.indexOf(".");
                                if (indice !== -1)
                                    firstchar = displayMoveName[indice + 1];
                                else
                                    firstchar = displayMoveName[0];
                            }
                        }

                        if(dictionaryDigitToChessPiece[firstchar] !== undefined)
                            objclass += dictionaryDigitToChessPiece[firstchar];
                        else
                            objclass += "pawn";

                        if(displayMoveName.includes("#"))
                            objclass += "-mate";

                        if(pathNameStack.length % 2 === 0){
                            objclass += '-white';
                        }else{
                            objclass += '-black';
                        }
                    }

                    objDiv.className = objclass;

                    nameDiv.className = 'name folder-name';
                    previewDiv.className = 'folder-preview';

                    if (treatAsSuggestion){
                        nameDiv.className = 'name suggestion-name';
                        previewDiv.className = 'suggestion-preview';
                    }
                }

                objDiv.addEventListener('click', () => {
                    selectedPieceId = null;
                    if (isLink) {
                        if (!linkTargetPath) {
                            showToast('Cartella di destinazione del link non trovata.');
                            return;
                        }
                        try {
                            var moveArg = convertNotation(displayMoveName, (pathNameStack.length) % 2);
                            if (movePiece(moveArg, true, true)) {
                                if (rec && recMoves.length > 0) {
                                    recMoves[recMoves.length - 1] = originalObj.name;
                                }
                                pathNameStack.push(originalObj.name);
                                displayFileSystem();
                                return;
                            }
                        } catch (e) {
                            // Fallback per link verso posizioni non raggiungibili con una singola mossa legale
                        }
                        followLink(linkTargetPath);
                        return;
                    }
                    movePiece(convertNotation(originalObj.name,(pathNameStack.length) % 2),true,true);
                    if (rec && recMoves.length > 0) {
                        recMoves[recMoves.length - 1] = originalObj.name;
                    }
                    pathNameStack.push(originalObj.name);
                    displayFileSystem();
                });

                if (isLink && !linkTargetPath) {
                    objDiv.classList.add('link-broken');
                    var badge = document.createElement('div');
                    badge.className = 'link-badge';
                    badge.textContent = '!';
                    objDiv.title = 'Link non valido: ' + originalObj.content.slice(5).trim();
                    objDiv.appendChild(badge);
                }
            }

            objDiv.appendChild(previewDiv);
            objDiv.appendChild(nameDiv);
            fragment.appendChild(objDiv);
            shownObjs.push(displayMoveName);
        }
    });
    fileSystem.forEach(obj => {
        if (JSON.stringify(obj.path) === effectiveOppositePathJson){
            //needToShowWarning(obj.path)
            //if(obj.type === "folder" && (obj.content === "suggestion" || isSubset(startingInWarning,pathNameStack))){
            //if(obj.type === "folder" && (obj.content === "suggestion" || suggestionInYourPath(obj.path))){
            if(obj.type === "folder" && !shownObjs.includes(obj.name)){
                const objDiv = document.createElement('div');
                const nameDiv = document.createElement('div');
                const previewDiv = document.createElement('div');
                previewDiv.textContent = obj.preview || '';

                if(pathNameStack.length % 2 === 0)
                    nameDiv.textContent = (pathNameStack.length/2).toString() + '. ' + obj.name;
                else
                    nameDiv.textContent = obj.name

                if(pathNameStack[1] === White){
                    objDiv.className = 'folder-icon-white warning-icon-white';
                }else if (pathNameStack[1] === Black) {
                    objDiv.className = 'folder-icon-black warning-icon-black';
                }

                //nameDiv.className = 'name folder-name';
                nameDiv.className = 'name suggestion-name';
                //previewDiv.className = 'folder-preview';
                previewDiv.className = 'suggestion-preview';
                /*
                if (obj.content === 'suggestion'){
                    nameDiv.className = 'name suggestion-name';
                    previewDiv.className = 'suggestion-preview';
                }
                */
                objDiv.addEventListener('click', () => {
                    /*
                    if(startingInWarning.length === 0){
                        startingInWarning = pathNameStack.slice();
                    }
                    */
                    selectedPieceId = null;
                    movePiece(convertNotation(obj.name,(pathNameStack.length) % 2),true,true);
                    if (rec && recMoves.length > 0) {
                        recMoves[recMoves.length - 1] = obj.name;
                    }
                    pathNameStack.push(obj.name);
                    displayFileSystem();
                    /*
                    if(startingInWarning.length === 0){
                        startingInWarning = pathNameStack.slice();
                    }
                    if(!obj.name.includes("#")){
                        pathNameStack.push(obj.name);
                        displayFileSystem();
                    }
                    */
                });

                objDiv.appendChild(previewDiv);
                objDiv.appendChild(nameDiv);
                fragment.appendChild(objDiv);
            }

        }

    });
    fileSystemDiv.appendChild(fragment);
    renderAnnotations();
    //console.log("fileSystem", JSON.stringify(fileSystem));
}

function suggestionInYourPath(path){
    //console.error("needToShowWarning",path)
    for(var i=0;i<path.length;i++){
        try{
            //console.log("coooo",fileSystem.find(obj => obj.name == path[i] && JSON.stringify(obj.path) === JSON.stringify(path.slice(0,i))))
            //console.log("== sugg",fileSystem.find(obj => obj.name == path[i] && JSON.stringify(obj.path) === JSON.stringify(path.slice(0,i))).content === "suggestion")
            if (fileSystem.find(obj => obj.name == path[i] && JSON.stringify(obj.path) === JSON.stringify(path.slice(0,i))).content === "suggestion"){
                return true;
            }
        }catch(e){
        }
    }
    return false;
}

function calcOppositePathNameStack(){
    oppositePathNameStack = pathNameStack.slice();
    oppositePathNameStack[1] = oppositeColor;
}

/*function isSubset(array1, array2) {
    if (array1.length === 0) {
        return false;
    }
    if (array1.length > array2.length) {
        return false;
    }
    return array1.every(val => array2.includes(val));
}
*/

function removeFileContent() {
    let contentDivs = document.querySelectorAll('.file-content');
    contentDivs.forEach(function(contentDiv) {
        contentDiv.parentNode.removeChild(contentDiv);
    });
}


function displayFileContent(obj) {
    if(obj.type === 'file'){
        
        displayPath();
        
        removeFileContent();

        var backButton = document.getElementById('back-button');
        backButton.style.display = 'block';
        // Rimuove tutti i nodi figli dal body
        let folderViewDiv = document.getElementById('folder-view');
        while(folderViewDiv.firstChild){
            folderViewDiv.removeChild(folderViewDiv.firstChild);
        }

        // Crea e aggiunge il contentDiv
        let contentDiv = document.createElement('div');
        contentDiv.innerHTML = obj.content; // Usa innerHTML invece di textContent
        contentDiv.classList.add('file-content'); // Aggiungi la classe "file-content"
        contentDiv.style.marginTop = '40px';
        contentDiv.style.marginLeft = '30px';
        document.body.appendChild(contentDiv);
    }
}

// Aggiungi questa funzione per gestire il click sul pulsante "Indietro"
function goBack() {
    document.body.style.backgroundColor = defaultBackgroundColor;
    if(inFile){
        removeFileContent();
        inFile = false;
    }
    if(writingActive){
        document.body.removeChild(textarea);
        writingActive = false;
    }

    if (linkReturnStack.length > 0 && JSON.stringify(pathNameStack) === JSON.stringify(linkReturnStack[linkReturnStack.length - 1].jumpedTo)) {
        var linkOrigin = linkReturnStack.pop();
        selectedPieceId = null;
        pathNameStack = linkOrigin.returnTo.slice();
        oppositeColor = pathNameStack[1] === Black ? White : Black;
        syncBoardToPath();
        displayFileSystem();
        return;
    }

    if(pathNameStack.length === 2){
        console.log("return to first folder html page");
        pathNameStack.pop();
        window.location.href = firstfolderhtmlpage;       
    }

    selectedPieceId = null;
    if(chessboardHistory.length > 0){
        var lastMove = chessboardHistory[chessboardHistory.length - 1].split('-');
        chessboardHistory.pop();
        if (rec && recMoves.length > 0) {
            recMoves.pop();
        }
        if (lastMove[3] === 'castle') {
            var kingPiece = chessPieces.find(piece => piece.position === lastMove[1] && piece.inGame === true);
            var rookPiece = chessPieces.find(piece => piece.position === lastMove[5] && piece.inGame === true);
            if (kingPiece) {
                movePiece([kingPiece, lastMove[1] + '-' + lastMove[0] + '-false'], true, false);
            }
            if (rookPiece) {
                movePiece([rookPiece, lastMove[5] + '-' + lastMove[4] + '-false'], true, false);
            }
        } else {
            var movedPiece = chessPieces.find(piece => piece.position === lastMove[1] && piece.inGame === true);
            var arg = [movedPiece, lastMove[1] + '-' + lastMove[0] + '-false'];
            movePiece(arg,true,false);
            if (lastMove[3] === 'promo' && movedPiece) {
                movedPiece.name = 'P';
                var movedDiv = document.getElementById(movedPiece.id);
                if (movedDiv) {
                    movedDiv.className = 'chess-piece pawn-' + (movedPiece.color === 0 ? 'white' : 'black');
                }
            }
            if(lastMove[2] != "0"){       //se un pezzo è stato mangiato lo "resuscitiamo"
                var targetPiece = chessPieces.find(piece => piece.id == lastMove[2] && piece.inGame === false);
                if (targetPiece) {
                    targetPiece.inGame = true;

                    var div = document.createElement('div');
                    var className = 'chess-piece ';
                    switch(targetPiece.name){
                        case "R": className += 'rook'; break;
                        case "N": className += 'knight'; break;
                        case "B": className += 'bishop'; break;
                        case "Q": className += 'queen'; break;
                        case "K": className += 'king'; break;
                        case "P": className += 'pawn'; break;
                    }
                    className += '-' + (targetPiece.color === 0 ? 'white' : 'black');
                    div.className = className;
                    div.id = targetPiece.id;
                    div.setAttribute('draggable', 'true');
                    attachPieceListeners(div);
                    var restoreCell = lastMove[3] === 'ep' ? lastMove[4] : lastMove[1];
                    document.getElementById(restoreCell).appendChild(div);
                }
            }
        }
    }

    if (pathNameStack.length > 1) {
        pathNameStack.pop();
        /*
        if(JSON.stringify(pathNameStack) === JSON.stringify(startingInWarning)){
            startingInWarning = [];
        }
        */
        
        displayFileSystem();
        displayPath(); // Aggiorna il percorso visualizzato
    }
}

function saveFileSystemToGit() {
    if (useLocalStorage){
        localStorage.setItem('fileSystem', JSON.stringify(fileSystem));
    }else{
        updateGist(gistId, gistToken, gistFilename, JSON.stringify(fileSystem))
            .then(response => {
                console.log('L\'operazione è andata a buon fine:', response);
                showToast('Data succesfully updated');
            })
            .catch(error => {
                console.error('Si è verificato un errore:', error);
                showToast('Error during data update');
            });
    }
    //set(fileSystemRef, JSON.stringify(fileSystem));
    //console.log(JSON.stringify(fileSystem));
}

function saveFileSystemToServer(silent=false) {
    fetch('/DBChess/save_filesystem', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(fileSystem)
    })
    .then(response => response.json())
    .then(data => {
        if (data.status === 'success') {
            if (!silent) {
                showToast('File system saved!');
            }
        } else {
            showToast('Error saving file system: ' + data.message);
        }
    })
    .catch(error => {
        showToast('Errore di rete: ' + error);
    });
}

/*
function displayPath() {
    var pathDisplay = document.getElementById('path-display');

    if(inFile && selectedObj){
        var pathContent = pathNameStack.slice(1, -1).join(' / ');
        pathContent += ' / ' + selectedObj.preview + ' -- ' + selectedObj.name;
    }else{
        var pathContent = pathNameStack.slice(1).join(' / ');
    }
    // Unisci solo gli elementi di pathNameStack a partire dal secondo elemento
    if(writingActive && enableWritingInPathDisplay){
        pathContent = pathContent + '    --->  Writing...';
    }
    pathDisplay.textContent = pathContent;

}
*/


function displayPath() {
    var pathDisplay = document.getElementById('path-display');
    var pathContent = '<a class="displayPathFolder" href="' + currPage + "?path=" + pathNameStack[1] + '">' + pathNameStack[1] + '</a>';
    //var pathContent = pathNameStack[1];
    var moveNumber;

    for (var i = 2; i < pathNameStack.length; i++) {

        var resolvedPrefix = resolveStoragePath(pathNameStack.slice(0, i));
        selObj = fileSystem.find(obj => obj.name === pathNameStack[i] && JSON.stringify(obj.path) === JSON.stringify(resolvedPrefix));
        if(!selObj){
            calcOppositePathNameStack();
            var resolvedOppPrefix = resolveStoragePath(oppositePathNameStack.slice(0, i));
            selObj = fileSystem.find(obj => obj.name === oppositePathNameStack[i] && JSON.stringify(obj.path) === JSON.stringify(resolvedOppPrefix));
        }
        //console.error("displaypath, path",JSON.stringify(pathNameStack));
        //console.error("displaypath, name",pathNameStack[i]);
        if (selObj) {
            if(i % 2 === 0)
                moveNumber = (i/2).toString() + '. ';
            else
                moveNumber = ''; 
            pathContent += ' / <a class="displayPathFolder" href="' + currPage + "?path=" + encodeURIComponent(pathNameStack.slice(1,i+1).join('/').replace(/O-O-O/g, "O_O_O").replace(/O-O/g, "O_O").replace(/\//g, '-')) + '">';
            //console.error('displayPath found:', selObj);
            if (selObj.preview !== '') {
                if (selObj.type === 'file') {
                    pathContent += moveNumber + selObj.preview + '  (' + selObj.name + ') ';
                    continue; // Interrompe il ciclo
                }else if (selObj.type === 'folder') {
                    pathContent += moveNumber + selObj.name  + ' (' + selObj.preview + ') ';
                    //pathContent += ' / <a href="' + currPage + "?path=" + pathNameStack.slice(1).join('/') + '">' + selObj.name  + ' (' + selObj.preview + ')</a>';
                    continue; // Interrompe il ciclo                   
                }
            }
            
        }else{
            if(i % 2 === 0)
                moveNumber = (i/2).toString() + '. ';
            else
                moveNumber = ''; 
            pathContent += ' / <a class="displayPathFolder" href="' + currPage + "?path=" + encodeURIComponent(pathNameStack.slice(1,i+1).join('/').replace(/O-O-O/g, "O_O_O").replace(/O-O/g, "O_O").replace(/\//g, '-')) + '">';
        }

        
        pathContent += moveNumber + pathNameStack[i];
        pathContent += '</a>';
    }
    
    //if (inFile && selectedObj)
    //    pathContent += ' / ' + selectedObj.preview + ' -- ' + selectedObj.name;
    
    if(writingActive && enableWritingInPathDisplay) {
        pathContent += '    --->  Writing...';
    }

    //pathDisplay.textContent = pathContent;
    pathDisplay.innerHTML = pathContent;
}




function goIntoFolder(folderName) {
    pathNameStack.push(folderName);
    displayFileSystem();
    displayPath(); // Aggiorna il percorso visualizzato
}


async function loadFileSystemFromGit() {
    if(useLocalStorage){
        const savedFileSystem = localStorage.getItem('fileSystem');
        if (savedFileSystem) {
            fileSystem = JSON.parse(savedFileSystem);
        }
    }else{
        const githubData = await getGistContent(gistId,gistFilename);
        
        //console.log("githubData", githubData);
        fileSystem = JSON.parse(githubData);
        console.log(fileSystem);
        //console.log("fileSystem", fileSystem);
        return "endOfLoadFileSystemFunction";
    }
}

async function loadFileSystemFromServer() {
    if(useLocalStorage){
        const savedFileSystem = localStorage.getItem('fileSystem');
        if (savedFileSystem) {
            fileSystem = JSON.parse(savedFileSystem);
        }
    }else{
        const response = await fetch('/DBChess/get_filesystem');
        if (!response.ok) throw new Error('Errore nel caricamento del file system');
        const text = await response.text();
        fileSystem = JSON.parse(text);
        return "endOfLoadFileSystemFunction";
    }
}

/*
document.getElementById('append-context').addEventListener('click', function() {
    appendContent();
});
*/

function appendContent() {
    var newContent = prompt("Inserisci il contenuto da aggiungere:");
    selectedObj.content += newContent;
    saveFileSystemToServer();
    displayFileContent(selectedObj);
}



function deleteall(){
    fileSystem = defaultFileSystem;
    localStorage.clear();
    console.log('Tutti i dati sono stati eliminati dal Local Storage.');
    saveFileSystemToServer();
    displayFileSystem();
}

async function startingFunction(){

    document.body.style.backgroundColor = defaultBackgroundColor;
    
    await loadFileSystemFromServer();/*
    endOfLoadFileSystemFunction.then((risultato) => {
        console.log(risultato); // Stampa: "Risultato"
    });
    //*/

    if(fileSystem.length === 0){
        fileSystem = defaultFileSystem;
    }
    addBackButtonIfNecessary();
    var file = fileSystem.find(file => file.name === pathNameStack[pathNameStack.length - 1])
    if(file)
        displayFileContent(file);


    syncBoardToPath();

    displayFileSystem();
}

function syncBoardToPath() {
    pieces_id = 1;
    chessboardHistory = [];
    selectedPieceId = null;
    chessPieces = [
        new Piece('R', 0, 'a1'), new Piece('N', 0, 'b1'), new Piece('B', 0, 'c1'), new Piece('Q', 0, 'd1'), new Piece('K', 0, 'e1'), new Piece('B', 0, 'f1'), new Piece('N', 0, 'g1'), new Piece('R', 0, 'h1'),
        new Piece('R', 1, 'a8'), new Piece('N', 1, 'b8'), new Piece('B', 1, 'c8'), new Piece('Q', 1, 'd8'), new Piece('K', 1, 'e8'), new Piece('B', 1, 'f8'), new Piece('N', 1, 'g8'), new Piece('R', 1, 'h8'),
        new Piece('P', 0, 'a2'), new Piece('P', 0, 'b2'), new Piece('P', 0, 'c2'), new Piece('P', 0, 'd2'), new Piece('P', 0, 'e2'), new Piece('P', 0, 'f2'), new Piece('P', 0, 'g2'), new Piece('P', 0, 'h2'),
        new Piece('P', 1, 'a7'), new Piece('P', 1, 'b7'), new Piece('P', 1, 'c7'), new Piece('P', 1, 'd7'), new Piece('P', 1, 'e7'), new Piece('P', 1, 'f7'), new Piece('P', 1, 'g7'), new Piece('P', 1, 'h7')
    ];

    if (pathNameStack.length > 2) {
        var color = 0;
        pathNameStack.slice(2).forEach(move => {
            try {
                movePiece(convertNotation(move, (color++) % 2), false);
            } catch (e) {
                console.error("Errore mossa iniziale:", move, e);
            }
        });
    }
    showChessboard(pathNameStack[1]);
    initBoardListeners();
    renderAnnotations();
}

function initBoardListeners() {
    var board = document.getElementById('chessBoard');
    if (board) {
        board.addEventListener('mousedown', function(e) {
            if (e.button === 2) {
                var td = e.target.closest('#chessBoard td');
                if (!td) return;
                e.preventDefault();
                arrowDragStart = { square: td.id, color: getAnnotationColorFromEvent(e) };
                arrowDragCurrent = td.id;
            }
        });
    }

    var pieces = document.querySelectorAll('.chess-piece');
    pieces.forEach(function(piece) {
        piece.setAttribute('draggable', 'true');
        attachPieceListeners(piece);
    });

    var squares = document.querySelectorAll('#chessBoard td');
    squares.forEach(function(square) {
        // Permette il drop sull'elemento quando si trascina sopra
        square.addEventListener('dragover', function(e) {
            e.preventDefault();
        });
      
        // Quando si rilascia l'elemento, ottiene l'ID del pezzo trascinato e lo appende alla cella
        square.addEventListener('drop', function(e) {
            e.preventDefault();
            var pieceId = e.dataTransfer.getData('text/plain');
            var toCellId = e.currentTarget.id;
            var piece = chessPieces.find(piece => piece.id == pieceId && piece.inGame === true);
            executeBoardMove(piece, toCellId);
        });

        square.addEventListener('click', function(e) {
            if(selectedPieceId){
                var toCellId = e.currentTarget.id;
                var piece = chessPieces.find(piece => piece.id == selectedPieceId && piece.inGame === true);
                executeBoardMove(piece, toCellId);
            }
        });
    });
}

function attachPieceListeners(piece) {
    piece.addEventListener('dragstart', function(e) {
        e.dataTransfer.setData('text/plain', e.target.id);
    });

    piece.addEventListener('click', function() {
        const pezzo = chessPieces.find(p => p.id == piece.id && p.inGame === true);
        var incell;
        if (pezzo && pezzo.color == pathNameStack.length % 2) {
            selectedPieceId = piece.id;
            legalMoves = pieceMoves(pezzo);
            console.log("legalMoves", legalMoves);
            // Per ogni mossa valida, mostra il pallino nella casella corrispondente
            legalMoves.forEach(function(toCellId) {
                let casella = document.getElementById(toCellId);
                if(chessPieces.find(p => p.position == toCellId && p.inGame === true && p.color != pezzo.color) || isEnPassant(pezzo, toCellId))
                    incell = casella.querySelector('.corners');
                else
                    incell = casella.querySelector('.ball');
                incell.style.visibility = 'visible';
                incellsOn.push(incell);
            });
        }
    });
}

function findMatchingFolderName(moveNotation, jsonPathNameStack) {
    var cleanTarget = moveNotation.replace(/[+#]/g, '');
    var exact = fileSystem.find(obj => obj.name === moveNotation && JSON.stringify(obj.path) === jsonPathNameStack);
    if (exact) return exact.name;
    var normalized = fileSystem.find(obj => obj.name.replace(/[\[\]*]/g, '') === moveNotation && JSON.stringify(obj.path) === jsonPathNameStack);
    if (normalized) return normalized.name;
    var loose = fileSystem.find(obj => obj.name.replace(/[\[\]*+#]/g, '') === cleanTarget && JSON.stringify(obj.path) === jsonPathNameStack);
    if (loose) return loose.name;
    return moveNotation;
}

function executeBoardMove(piece, toCellId) {
    if (!piece) return;
    if (canPieceReach(piece, toCellId) && piece.color === pathNameStack.length % 2) {
        selectedPieceId = null;
        var isCastle = piece.name === 'K' && Math.abs(toCellId.charCodeAt(0) - piece.position.charCodeAt(0)) === 2;
        var reverse_move;
        if (isCastle) {
            reverse_move = reverseConvertNotation(piece, toCellId, false);
            var castleStr = toCellId.charCodeAt(0) > piece.position.charCodeAt(0) ? 'O-O-false' : 'O-O-O';
            movePiece([piece, castleStr], true, true);
        } else {
            var eattenPieces = chessPieces.filter(currentPiece => currentPiece.position == toCellId && currentPiece.inGame === true && currentPiece.color != piece.color);
            var eat = (eattenPieces.length > 0 || isEnPassant(piece, toCellId)) ? 'true' : 'false';
            var promotion = null;
            if (piece.name === 'P' && (toCellId[1] === '8' || toCellId[1] === '1')) {
                var promoInput = prompt("Promuovi pedone (Q, R, B, N):", "Q");
                promoInput = promoInput ? promoInput.trim().toUpperCase() : "Q";
                promotion = ['Q', 'R', 'B', 'N'].includes(promoInput) ? promoInput : 'Q';
            }
            reverse_move = reverseConvertNotation(piece, toCellId, eat === 'true', promotion);
            movePiece([piece, piece.position + '-' + toCellId.toString() + '-' + eat + (promotion ? '-' + promotion : '')], true, true);
        }
        var effectivePathJson = JSON.stringify(resolveStoragePath(pathNameStack));
        var matchedFolderName = findMatchingFolderName(reverse_move, effectivePathJson);
        if (rec && recMoves.length > 0) {
            recMoves[recMoves.length - 1] = matchedFolderName;
        }
        goIntoFolder(matchedFolderName);
    }
}

var activeAnnotationColor = 'red';
var arrowDragStart = null;
var arrowDragCurrent = null;

function getAnnotationColorFromEvent(e) {
    if (e && (e.shiftKey || e.altKey || e.ctrlKey)) {
        return activeAnnotationColor === 'green' ? 'red' : 'green';
    }
    return activeAnnotationColor;
}

function getCurrentMoveObj() {
    if (pathNameStack.length < 2) return null;
    var effectivePath = resolveStoragePath(pathNameStack);
    var name = effectivePath[effectivePath.length - 1];
    var parentPath = JSON.stringify(effectivePath.slice(0, -1));
    var obj = fileSystem.find(o => o.name === name && JSON.stringify(o.path) === parentPath);
    if (!obj && pathNameStack.length > 2) {
        calcOppositePathNameStack();
        var effectiveOpp = resolveStoragePath(oppositePathNameStack);
        var oppName = effectiveOpp[effectiveOpp.length - 1];
        var oppParent = JSON.stringify(effectiveOpp.slice(0, -1));
        obj = fileSystem.find(o => o.name === oppName && JSON.stringify(o.path) === oppParent);
    }
    return obj || null;
}

function getSquareCenterSvg(square) {
    var file = square.charCodeAt(0) - 97;
    var rank = parseInt(square[1], 10);
    var isBlackView = pathNameStack[1] === Black;
    var col = isBlackView ? (7 - file) : file;
    var row = isBlackView ? (rank - 1) : (8 - rank);
    return { x: col * 100 + 50, y: row * 100 + 50 };
}

function createArrowPolygon(fromSq, toSq, color, isPreview) {
    var start = getSquareCenterSvg(fromSq);
    var end = getSquareCenterSvg(toSq);
    var dx = end.x - start.x;
    var dy = end.y - start.y;
    var len = Math.hypot(dx, dy);
    if (len < 1) return null;

    var ux = dx / len;
    var uy = dy / len;
    var px = -uy;
    var py = ux;

    var headLen = Math.min(34, len * 0.45);
    var startOffset = Math.min(34, Math.max(16, len - headLen - 20));
    var sx = start.x + ux * startOffset;
    var sy = start.y + uy * startOffset;
    var ex = end.x - ux * 12;
    var ey = end.y - uy * 12;
    var bx = ex - ux * headLen;
    var by = ey - uy * headLen;

    var hw = 9;
    var aw = 22;
    var points = [
        (sx + px * hw) + ',' + (sy + py * hw),
        (bx + px * hw) + ',' + (by + py * hw),
        (bx + px * aw) + ',' + (by + py * aw),
        ex + ',' + ey,
        (bx - px * aw) + ',' + (by - py * aw),
        (bx - px * hw) + ',' + (by - py * hw),
        (sx - px * hw) + ',' + (sy - py * hw)
    ].join(' ');

    var poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    poly.setAttribute('points', points);
    poly.setAttribute('fill', color === 'red' ? '#c82424' : '#1b8a2f');
    poly.setAttribute('opacity', isPreview ? '0.45' : '0.74');
    return poly;
}

function renderAnnotations(previewArrow) {
    var tds = document.querySelectorAll('#chessBoard td');
    tds.forEach(function(td) {
        td.classList.remove('highlight-green', 'highlight-red');
    });

    var svg = document.getElementById('chess-arrows');
    if (svg) {
        svg.innerHTML = '';
    }

    var currentObj = getCurrentMoveObj();
    var annotations = currentObj && currentObj.annotations ? currentObj.annotations : null;
    if (!annotations && rec) {
        annotations = recAnnotations[JSON.stringify(resolveStoragePath(pathNameStack))] || null;
    }
    if (annotations) {
        if (Array.isArray(annotations.squares)) {
            annotations.squares.forEach(function(sq) {
                var td = document.getElementById(sq.square);
                if (td) {
                    td.classList.add(sq.color === 'red' ? 'highlight-red' : 'highlight-green');
                }
            });
        }
        if (svg && Array.isArray(annotations.arrows)) {
            annotations.arrows.forEach(function(ar) {
                var poly = createArrowPolygon(ar.from, ar.to, ar.color, false);
                if (poly) svg.appendChild(poly);
            });
        }
    }

    if (svg && previewArrow && previewArrow.from && previewArrow.to && previewArrow.from !== previewArrow.to) {
        var prevPoly = createArrowPolygon(previewArrow.from, previewArrow.to, previewArrow.color, true);
        if (prevPoly) svg.appendChild(prevPoly);
    }
}

function ensureMoveAnnotations() {
    var obj = getCurrentMoveObj();
    if (obj) {
        if (!obj.annotations) {
            obj.annotations = { arrows: [], squares: [] };
        }
        if (!Array.isArray(obj.annotations.arrows)) obj.annotations.arrows = [];
        if (!Array.isArray(obj.annotations.squares)) obj.annotations.squares = [];
        return { annotations: obj.annotations, obj: obj, isDraft: false };
    }
    if (rec) {
        var key = JSON.stringify(resolveStoragePath(pathNameStack));
        if (!recAnnotations[key]) {
            recAnnotations[key] = { arrows: [], squares: [] };
        }
        return { annotations: recAnnotations[key], draftKey: key, isDraft: true };
    }
    showToast('Salva prima questa mossa nel database per memorizzare frecce e caselle.');
    return null;
}

function cleanupAndSaveAnnotations(holder) {
    var ann = holder.annotations;
    var isEmpty = ann.arrows.length === 0 && ann.squares.length === 0;
    if (holder.isDraft) {
        if (isEmpty) {
            delete recAnnotations[holder.draftKey];
        }
        renderAnnotations();
        return;
    }
    if (isEmpty) {
        delete holder.obj.annotations;
    }
    renderAnnotations();
    saveFileSystemToServer(true);
}

function toggleSquareHighlight(square, color) {
    var holder = ensureMoveAnnotations();
    if (!holder) return;
    var squares = holder.annotations.squares;
    var idx = squares.findIndex(s => s.square === square);
    if (idx !== -1) {
        if (squares[idx].color === color) {
            squares.splice(idx, 1);
        } else {
            squares[idx].color = color;
        }
    } else {
        squares.push({ square: square, color: color });
    }
    cleanupAndSaveAnnotations(holder);
}

function toggleArrow(fromSq, toSq, color) {
    var holder = ensureMoveAnnotations();
    if (!holder) return;
    var arrows = holder.annotations.arrows;
    var idx = arrows.findIndex(a => a.from === fromSq && a.to === toSq);
    if (idx !== -1) {
        if (arrows[idx].color === color) {
            arrows.splice(idx, 1);
        } else {
            arrows[idx].color = color;
        }
    } else {
        arrows.push({ from: fromSq, to: toSq, color: color });
    }
    cleanupAndSaveAnnotations(holder);
}

function clearCurrentAnnotations() {
    var obj = getCurrentMoveObj();
    if (obj && obj.annotations) {
        delete obj.annotations;
        renderAnnotations();
        saveFileSystemToServer(true);
        return;
    }
    if (rec) {
        delete recAnnotations[JSON.stringify(resolveStoragePath(pathNameStack))];
    }
    renderAnnotations();
}

(function initAnnotationControls() {
    var btnGreen = document.getElementById('annot-color-green');
    var btnRed = document.getElementById('annot-color-red');
    var btnClear = document.getElementById('annot-clear');

    if (btnGreen && btnRed) {
        btnGreen.addEventListener('click', function() {
            activeAnnotationColor = 'green';
            btnGreen.classList.add('active');
            btnRed.classList.remove('active');
        });
        btnRed.addEventListener('click', function() {
            activeAnnotationColor = 'red';
            btnRed.classList.add('active');
            btnGreen.classList.remove('active');
        });
    }
    if (btnClear) {
        btnClear.addEventListener('click', clearCurrentAnnotations);
    }

    document.addEventListener('mousemove', function(e) {
        if (!arrowDragStart) return;
        var td = e.target && e.target.closest ? e.target.closest('#chessBoard td') : null;
        var hoverSq = td ? td.id : null;
        if (hoverSq !== arrowDragCurrent) {
            arrowDragCurrent = hoverSq;
            if (arrowDragCurrent && arrowDragCurrent !== arrowDragStart.square) {
                renderAnnotations({ from: arrowDragStart.square, to: arrowDragCurrent, color: arrowDragStart.color });
            } else {
                renderAnnotations();
            }
        }
    });

    document.addEventListener('mouseup', function(e) {
        if (!arrowDragStart || e.button !== 2) return;
        var td = e.target && e.target.closest ? e.target.closest('#chessBoard td') : null;
        var endSq = td ? td.id : arrowDragCurrent;
        var startSq = arrowDragStart.square;
        var color = arrowDragStart.color;
        arrowDragStart = null;
        arrowDragCurrent = null;
        if (endSq) {
            if (endSq === startSq) {
                toggleSquareHighlight(startSq, color);
            } else {
                toggleArrow(startSq, endSq, color);
            }
        } else {
            renderAnnotations();
        }
    });
})();

/*
// Funzione scrivi
function write() {
    const content = prompt("Inserisci il contenuto del file:");
    console.log(content);
    selectedObj.content = content;
    saveFileSystemToServer();
    displayFileContent(selectedObj);
}
*/


function write() {

    removeFileContent();
    writingActive = true;
    displayPath();
    // Crea un elemento textarea
    document.body.style.backgroundColor = writingBackgroundColor;
    textarea = document.createElement('textarea');
    textarea.style.backgroundColor = writingBackgroundColor;
    textarea.value = convertHtmlToTextarea(selectedObj.content);
    textarea.style.cursor = 'text';
    textarea.style.marginTop = '38px';
    textarea.style.marginLeft = '28px';
    textarea.style.width = '90%'; // Imposta la larghezza al 100%
    textarea.style.height = '80vh';
    textarea.style.border = 'none'; // Rimuove i bordi
    textarea.style.outline = 'none'; // Rimuove l'outline
    textarea.style.boxShadow = 'none';
    textarea.style.resize = 'none';
    textarea.style.fontFamily = window.getComputedStyle(document.body).fontFamily;
    textarea.style.fontSize = window.getComputedStyle(document.body).fontSize;

    // Aggiungi il textarea al documento
    document.body.appendChild(textarea);


    
    
    /*
    // Aggiungi un listener per l'evento 'blur' al textarea
    textarea.addEventListener('blur', function() {
        // Quando l'utente finisce di modificare il textarea, salva il contenuto
        selectedObj.content = textarea.value.replace(/\n/g, '<br>');
        saveFileSystemToServer();
        displayFileContent(selectedObj);

        // Rimuovi il textarea dal documento
        document.body.removeChild(textarea);
        writingActive = false;
    });
    */

    document.getElementById('save-context').addEventListener('click', function() {
        exitWriting(true);
    });

    document.getElementById('no-save-context').addEventListener('click', function() {
        exitWriting(false);
    });

    // Imposta il focus sul textarea
    textarea.focus();
}

function exitWriting(save){
    writingActive = false;
    document.body.style.backgroundColor = defaultBackgroundColor;
    if (save) {
        //selectedObj.content = textarea.value.replace(/\n/g, '<br>');
        selectedObj.content = convertTextareaContentToHtml(textarea.value);
        saveFileSystemToServer();
    }
    displayFileContent(selectedObj);

        // Rimuovi il textarea dal documento
    if(document.body.contains(textarea))
        document.body.removeChild(textarea);
    
}



// Aggiungi listener per l'evento 'input' all'elemento di input
document.getElementById('write-context').addEventListener('click', function() {
    write();
});

function reverseConvertNotation(chessPiece, toCellId, eat, promotion = null) {
    let moveNotation = '';
    const fromX = chessPiece.position.charCodeAt(0) - 'a'.charCodeAt(0);
    const toX = toCellId.charCodeAt(0) - 'a'.charCodeAt(0);

    if (chessPiece.name === 'K' && Math.abs(toX - fromX) === 2) {
        moveNotation = toX > fromX ? 'O-O' : 'O-O-O';
    } else {
        // Inizializza la notazione della mossa con il nome del pezzo, se non è un pedone
        moveNotation = chessPiece.name !== 'P' ? chessPiece.name : '';

        // Disambiguazione se un altro pezzo dello stesso tipo può raggiungere la stessa casella
        if (chessPiece.name !== 'P' && chessPiece.name !== 'K') {
            var otherPieces = chessPieces.filter(p =>
                p.id !== chessPiece.id &&
                p.inGame === true &&
                p.color === chessPiece.color &&
                p.name === chessPiece.name &&
                canPieceReach(p, toCellId)
            );
            if (otherPieces.length > 0) {
                var sameFile = otherPieces.some(p => p.position[0] === chessPiece.position[0]);
                var sameRank = otherPieces.some(p => p.position[1] === chessPiece.position[1]);
                if (!sameFile) {
                    moveNotation += chessPiece.position[0];
                } else if (!sameRank) {
                    moveNotation += chessPiece.position[1];
                } else {
                    moveNotation += chessPiece.position;
                }
            }
        }

        // Se il pezzo mangia un altro pezzo, aggiungi 'x' alla notazione
        if (eat) {
            if (chessPiece.name == 'P'){
                moveNotation += chessPiece.position[0];
            }
            moveNotation += 'x';
        }

        // Aggiungi la cella di destinazione alla notazione
        moveNotation += toCellId;

        if (promotion) {
            moveNotation += '=' + promotion;
        }
    }

    simulateMove(chessPiece, toCellId, function() {
        if (isCheck(chessPiece)){
            if (isCheckmate(chessPiece))
                moveNotation += "#";
            else
                moveNotation += "+";
        }
    }, promotion);

    console.log("moveNotation", moveNotation);
    return moveNotation;
}

function hasSquareMoved(square) {
    return chessboardHistory.some(entry => {
        var parts = entry.split('-');
        return parts[0] === square || parts[1] === square;
    });
}

function isEnPassant(piece, targetPosition) {
    if (!piece || piece.name !== 'P' || chessboardHistory.length === 0) {
        return false;
    }
    var lastMove = chessboardHistory[chessboardHistory.length - 1].split('-');
    var lastFrom = lastMove[0];
    var lastTo = lastMove[1];
    if (!lastFrom || !lastTo || lastFrom.length !== 2 || lastTo.length !== 2) {
        return false;
    }
    var lastPawn = chessPieces.find(p => p.position === lastTo && p.inGame === true && p.name === 'P' && p.color !== piece.color);
    if (!lastPawn) {
        return false;
    }
    var fromRank = parseInt(lastFrom[1]);
    var toRank = parseInt(lastTo[1]);
    if (lastFrom[0] !== lastTo[0] || Math.abs(fromRank - toRank) !== 2) {
        return false;
    }
    var passedSquare = lastTo[0] + ((fromRank + toRank) / 2);
    return targetPosition === passedSquare &&
        piece.position[1] === lastTo[1] &&
        Math.abs(piece.position.charCodeAt(0) - lastTo.charCodeAt(0)) === 1;
}

function isSquareAttacked(targetPosition, byColor) {
    const targetX = targetPosition.charCodeAt(0) - 'a'.charCodeAt(0);
    const targetY = parseInt(targetPosition[1]) - 1;

    for (let i = 0; i < chessPieces.length; i++) {
        const piece = chessPieces[i];
        if (!piece.inGame || piece.color !== byColor || piece.position === targetPosition) {
            continue;
        }
        switch (piece.name) {
            case 'P': {
                const pawnX = piece.position.charCodeAt(0) - 'a'.charCodeAt(0);
                const pawnY = parseInt(piece.position[1]) - 1;
                const dirY = piece.color === 0 ? 1 : -1;
                if (Math.abs(pawnX - targetX) === 1 && targetY === pawnY + dirY) {
                    return true;
                }
                break;
            }
            case 'N':
                if (canKnightReach(piece.position, targetPosition)) return true;
                break;
            case 'B':
                if (canBishopReach(piece.position, targetPosition) && isPathClearBishop(piece, targetPosition)) return true;
                break;
            case 'R':
                if (canRookReach(piece.position, targetPosition) && isPathClearRook(piece, targetPosition)) return true;
                break;
            case 'Q':
                if (canQueenReach(piece.position, targetPosition) && isPathClearQueen(piece, targetPosition)) return true;
                break;
            case 'K':
                if (canKingReach(piece.position, targetPosition)) return true;
                break;
        }
    }
    return false;
}

function isKingInCheck(kingColor) {
    var king = chessPieces.find(piece => piece.name === 'K' && piece.color === kingColor && piece.inGame === true);
    if (!king) return false;
    return isSquareAttacked(king.position, 1 - kingColor);
}

function canCastle(king, targetPosition) {
    if (!king || king.name !== 'K') return false;
    var rank = king.color === 0 ? '1' : '8';
    var kingStart = 'e' + rank;
    if (king.position !== kingStart) return false;
    if (targetPosition !== 'g' + rank && targetPosition !== 'c' + rank) return false;

    var isKingSide = targetPosition === 'g' + rank;
    var rookStart = (isKingSide ? 'h' : 'a') + rank;
    var rook = chessPieces.find(p => p.name === 'R' && p.color === king.color && p.position === rookStart && p.inGame === true);
    if (!rook || hasSquareMoved(kingStart) || hasSquareMoved(rookStart)) return false;

    var emptySquares = isKingSide ? ['f' + rank, 'g' + rank] : ['b' + rank, 'c' + rank, 'd' + rank];
    for (var i = 0; i < emptySquares.length; i++) {
        if (chessPieces.find(p => p.position === emptySquares[i] && p.inGame === true)) {
            return false;
        }
    }

    var enemyColor = 1 - king.color;
    var checkSquares = isKingSide ? ['e' + rank, 'f' + rank, 'g' + rank] : ['e' + rank, 'd' + rank, 'c' + rank];
    for (var j = 0; j < checkSquares.length; j++) {
        if (isSquareAttacked(checkSquares[j], enemyColor)) {
            return false;
        }
    }
    return true;
}

function simulateMove(piece, targetPosition, callback, promotion = null) {
    var oldPos = piece.position;
    var oldName = piece.name;
    var startX = oldPos.charCodeAt(0) - 'a'.charCodeAt(0);
    var startY = parseInt(oldPos[1]) - 1;
    var targetX = targetPosition.charCodeAt(0) - 'a'.charCodeAt(0);
    var targetY = parseInt(targetPosition[1]) - 1;

    var captured = null;
    var rook = null;
    var rookOldPos = null;
    var pushedHistory = false;

    if (piece.name === 'K' && Math.abs(targetX - startX) === 2) {
        var rank = piece.color === 0 ? '1' : '8';
        var rookFrom = targetX > startX ? 'h' + rank : 'a' + rank;
        var rookTo = targetX > startX ? 'f' + rank : 'd' + rank;
        rook = chessPieces.find(p => p.name === 'R' && p.color === piece.color && p.position === rookFrom && p.inGame === true);
        if (rook) {
            rookOldPos = rook.position;
            rook.position = rookTo;
        }
    } else if (isEnPassant(piece, targetPosition)) {
        var epSquare = targetPosition[0] + oldPos[1];
        captured = chessPieces.find(p => p.position === epSquare && p.color !== piece.color && p.inGame === true);
    } else {
        captured = chessPieces.find(p => p.position === targetPosition && p.color !== piece.color && p.inGame === true);
    }

    if (captured) {
        captured.inGame = false;
    }
    piece.position = targetPosition;
    if (promotion) {
        piece.name = promotion;
    }
    if (oldName === 'P' && Math.abs(targetY - startY) === 2) {
        chessboardHistory.push(oldPos + '-' + targetPosition + '-0');
        pushedHistory = true;
    }

    try {
        return callback();
    } finally {
        if (pushedHistory) {
            chessboardHistory.pop();
        }
        piece.position = oldPos;
        piece.name = oldName;
        if (captured) {
            captured.inGame = true;
        }
        if (rook) {
            rook.position = rookOldPos;
        }
    }
}

function wouldLeaveKingInCheck(piece, targetPosition) {
    return simulateMove(piece, targetPosition, function() {
        return isKingInCheck(piece.color);
    });
}

function isCheck(chessPiece) {
    return isKingInCheck(1 - chessPiece.color);
}

function isCheckmate(chessPiece, returnlegalMoves = false) {
    var defenderColor = 1 - chessPiece.color;
    if (!isKingInCheck(defenderColor)) {
        return returnlegalMoves ? [] : false;
    }
    if (returnlegalMoves) {
        var king = chessPieces.find(piece => piece.name === 'K' && piece.color === defenderColor && piece.inGame === true);
        return king ? pieceMoves(king) : [];
    }
    var defenderPieces = chessPieces.filter(piece => piece.color === defenderColor && piece.inGame === true);
    for (var i = 0; i < defenderPieces.length; i++) {
        if (pieceMoves(defenderPieces[i]).length > 0) {
            return false;
        }
    }
    return true;
}

function bishopMoves(posizione) {
    const mosse_valide = [];
    const x = posizione.charCodeAt(0) - 'a'.charCodeAt(0);
    const y = parseInt(posizione[1]) - 1;

    var bishop = chessPieces.find(piece => piece.position === posizione);

    // Calcola le possibili mosse lungo le diagonali
    for (let dx = -1; dx <= 1; dx += 2) {
        for (let dy = -1; dy <= 1; dy += 2) {
            let nx = x + dx;
            let ny = y + dy;
            while (nx >= 0 && nx < 8 && ny >= 0 && ny < 8) {  // Controlla se la mossa è dentro la scacchiera
                const mossa = String.fromCharCode('a'.charCodeAt(0) + nx) + (ny + 1);
                var pieceAtMove = chessPieces.find(piece => piece.position === mossa);
                if(pieceAtMove && pieceAtMove.color === bishop.color) {
                    break; // Interrompe il ciclo se la mossa è occupata da un pezzo dello stesso colore
                }
                mosse_valide.push(mossa);
                nx += dx;
                ny += dy;
            }
        }
    }

    var bishopMoves = [];
    mosse_valide.filter(function(move) {
        if(isPathClearBishop(bishop, move))
            bishopMoves.push(move);
    });

    return bishopMoves;
}

function rookMoves(posizione) {
    const mosse_valide = [];
    const x = posizione.charCodeAt(0) - 'a'.charCodeAt(0);
    const y = parseInt(posizione[1]) - 1;

    var rook = chessPieces.find(piece => piece.position === posizione);

    // Calcola le possibili mosse lungo la stessa riga
    for (let dx = -1; dx <= 1; dx += 2) {
        let nx = x + dx;
        while (nx >= 0 && nx < 8) {  // Controlla se la mossa è dentro la scacchiera
            const mossa = String.fromCharCode('a'.charCodeAt(0) + nx) + (y + 1);
            var pieceAtMove = chessPieces.find(piece => piece.position === mossa);
            if(pieceAtMove && pieceAtMove.color === rook.color) {
                break; // Interrompe il ciclo se la mossa è occupata da un pezzo dello stesso colore
            }
            mosse_valide.push(mossa);
            nx += dx;
        }
    }

    // Calcola le possibili mosse lungo la stessa colonna
    for (let dy = -1; dy <= 1; dy += 2) {
        let ny = y + dy;
        while (ny >= 0 && ny < 8) {  // Controlla se la mossa è dentro la scacchiera
            const mossa = String.fromCharCode('a'.charCodeAt(0) + x) + (ny + 1);
            var pieceAtMove = chessPieces.find(piece => piece.position === mossa);
            if(pieceAtMove && pieceAtMove.color === rook.color) {
                break; // Interrompe il ciclo se la mossa è occupata da un pezzo dello stesso colore
            }
            mosse_valide.push(mossa);
            ny += dy;
        }
    }

    var rookMoves = [];
    mosse_valide.filter(function(move) {
        if(isPathClearRook(rook, move))
            rookMoves.push(move);
    });

    return rookMoves;
}

function queenMoves(posizione) {
    // Calcola le mosse valide per una torre e un alfiere
    const mosse_torre = rookMoves(posizione);
    const mosse_alfiere = bishopMoves(posizione);

    // Combina le mosse valide per una torre e un alfiere
    const mosse_valide = [...mosse_torre, ...mosse_alfiere];

    var queen = chessPieces.find(piece => piece.position === posizione);
    var queenMoves = [];
    mosse_valide.filter(function(move) {
        var pieceAtMove = chessPieces.find(piece => piece.position === move);
        if(pieceAtMove && pieceAtMove.color === queen.color) {
            return; // Ignora la mossa se è occupata da un pezzo dello stesso colore
        }
        if(isPathClearQueen(queen, move))
            queenMoves.push(move);
    });

    return queenMoves;
}

function knightMoves(posizione) {
    const mosse_valide = [];
    const x = posizione.charCodeAt(0) - 'a'.charCodeAt(0);
    const y = parseInt(posizione[1]) - 1;

    var knight = chessPieces.find(piece => piece.position === posizione);

    // Calcola le possibili mosse del cavallo
    const mosse_cavallo = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
    for (let i = 0; i < mosse_cavallo.length; i++) {
        let nx = x + mosse_cavallo[i][0];
        let ny = y + mosse_cavallo[i][1];
        if (nx >= 0 && nx < 8 && ny >= 0 && ny < 8) {  // Controlla se la mossa è dentro la scacchiera
            const mossa = String.fromCharCode('a'.charCodeAt(0) + nx) + (ny + 1);
            var pieceAtMove = chessPieces.find(piece => piece.position === mossa);
            if(pieceAtMove && pieceAtMove.color === knight.color) {
                continue; // Ignora la mossa se è occupata da un pezzo dello stesso colore
            }
            mosse_valide.push(mossa);
        }
    }

    return mosse_valide;
}

function kingMoves(posizione) {  //ritorna le mosse valide per il re non tiene conto degli scacchi ma tiene conto dei pezzi amici
    const mosse_valide = [];
    const x = posizione.charCodeAt(0) - 'a'.charCodeAt(0);
    const y = parseInt(posizione[1]) - 1;

    // Calcola le possibili mosse in tutte le direzioni
    for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
            if (dx !== 0 || dy !== 0) {  // Escludi la posizione corrente
                const nx = x + dx;
                const ny = y + dy;
                if (nx >= 0 && nx < 8 && ny >= 0 && ny < 8) {  // Controlla se la mossa è dentro la scacchiera
                    const mossa = String.fromCharCode('a'.charCodeAt(0) + nx) + (ny + 1);
                    mosse_valide.push(mossa);
                }
            }
        }
    }
    var king = chessPieces.find(piece => piece.position === posizione);
    var kingMoves = [];
    mosse_valide.filter(function(move) {
        if(isPathClearKing(king, move))
            kingMoves.push(move);
    });
    
    return kingMoves;
}

function pawnMoves(posizione) {
    const mosse_valide = [];
    const x = posizione.charCodeAt(0) - 'a'.charCodeAt(0);
    const y = parseInt(posizione[1]) - 1;

    var pawn = chessPieces.find(piece => piece.position === posizione && piece.inGame === true);

    // Calcola le possibili mosse in avanti
    var dy = pawn.color === 1 ? -1 : 1; // I pedoni bianchi si muovono verso l'alto, i pedoni neri verso il basso
   //console.log("dy",dy);

    const mossa = String.fromCharCode('a'.charCodeAt(0) + x) + (y + dy + 1);
    //console.log("mossa",mossa);
    var pieceAtMove = chessPieces.find(piece => piece.position === mossa && piece.inGame === true);
    //console.log("pieceAtMove",pieceAtMove);
    if (!pieceAtMove) {
        mosse_valide.push(mossa);
        // Controlla la mossa di due caselle se è la prima mossa del pedone
        if ((pawn.color === 0 && y === 1) || (pawn.color === 1 && y === 6)) {
            const mossa2 = String.fromCharCode('a'.charCodeAt(0) + x) + (y + 2*dy + 1);
            pieceAtMove = chessPieces.find(piece => piece.position === mossa2);
            if (!pieceAtMove) {
                mosse_valide.push(mossa2);
            }
        }
    }

    // Calcola le possibili mosse di cattura
    for (let dx = -1; dx <= 1; dx += 2) {
        const mossa = String.fromCharCode('a'.charCodeAt(0) + x + dx) + (y + dy + 1);
        pieceAtMove = chessPieces.find(piece => piece.position === mossa);
        if (pieceAtMove && pieceAtMove.color !== pawn.color) {
            mosse_valide.push(mossa);
        }
    }
    console.log("mosse_valide",mosse_valide);   
    return mosse_valide;
}



function pieceMoves(chessPiece) {
    /*
    switch (chessPiece.name) {
        case 'K':
            return kingMoves(chessPiece.position);
        case 'Q':
            return queenMoves(chessPiece.position);
        case 'R':
            return rookMoves(chessPiece.position);
        case 'B':
            return bishopMoves(chessPiece.position);
        case 'N':
            return knightMoves(chessPiece.position);
        case 'P':
            return pawnMoves(chessPiece.position);
        default:
            return [];
    }
    */
   var legalMoves = [];
    for (let colonna = 'a'.charCodeAt(0); colonna <= 'h'.charCodeAt(0); colonna++) {
        for (let riga = 1; riga <= 8; riga++) {
            let posizione = String.fromCharCode(colonna) + riga;
            if(canPieceReach(chessPiece, posizione)){
                legalMoves.push(posizione);
            }
        }
    }
    return legalMoves;
}



function canKnightReach(knightPosition, targetPosition) {
    // Converti le posizioni in coordinate numeriche
    var knightX = knightPosition.charCodeAt(0) - 'a'.charCodeAt(0);
    var knightY = parseInt(knightPosition[1]) - 1;
    var targetX = targetPosition.charCodeAt(0) - 'a'.charCodeAt(0);
    var targetY = parseInt(targetPosition[1]) - 1;

    // Calcola la differenza tra le coordinate del cavallo e quelle della posizione target
    var dx = Math.abs(knightX - targetX);
    var dy = Math.abs(knightY - targetY);

    // Un cavallo può raggiungere la posizione target se la differenza tra le coordinate x e y è (2, 1) o (1, 2)
    return (dx === 2 && dy === 1) || (dx === 1 && dy === 2);
}

function canBishopReach(bishopPosition, targetPosition) {
    // Converti le posizioni in coordinate numeriche
    var bishopX = bishopPosition.charCodeAt(0) - 'a'.charCodeAt(0);
    var bishopY = parseInt(bishopPosition[1]) - 1;
    var targetX = targetPosition.charCodeAt(0) - 'a'.charCodeAt(0);
    var targetY = parseInt(targetPosition[1]) - 1;

    // Un alfiere può raggiungere la posizione target se la differenza assoluta tra le coordinate x e y è la stessa
    return Math.abs(bishopX - targetX) === Math.abs(bishopY - targetY);
}

function canRookReach(rookPosition, targetPosition) {
    // Converti le posizioni in coordinate numeriche
    var rookX = rookPosition.charCodeAt(0) - 'a'.charCodeAt(0);
    var rookY = parseInt(rookPosition[1]) - 1;
    var targetX = targetPosition.charCodeAt(0) - 'a'.charCodeAt(0);
    var targetY = parseInt(targetPosition[1]) - 1;

    // Una torre può raggiungere la posizione target se le coordinate x o y sono le stesse
    return rookX === targetX || rookY === targetY;
}

function canQueenReach(queenPosition, targetPosition) {
    // Converti le posizioni in coordinate numeriche
    var queenX = queenPosition.charCodeAt(0) - 'a'.charCodeAt(0);
    var queenY = parseInt(queenPosition[1]) - 1;
    var targetX = targetPosition.charCodeAt(0) - 'a'.charCodeAt(0);
    var targetY = parseInt(targetPosition[1]) - 1;

    // Una regina può raggiungere la posizione target se le coordinate x o y sono le stesse (movimento della torre)
    // o se la differenza assoluta tra le coordinate x e y è la stessa (movimento dell'alfiere)
    return queenX === targetX || queenY === targetY || Math.abs(queenX - targetX) === Math.abs(queenY - targetY);
}

function canPawnReach(pawnPosition, targetPosition, isWhite, eat = false) {
    // Converti le posizioni in coordinate numeriche
    var pawnX = pawnPosition.charCodeAt(0) - 'a'.charCodeAt(0);
    var pawnY = parseInt(pawnPosition[1]) - 1;
    var targetX = targetPosition.charCodeAt(0) - 'a'.charCodeAt(0);
    var targetY = parseInt(targetPosition[1]) - 1;

    //console.log("pawn", pawnX, pawnY, "target", targetX, targetY, "isWhite", isWhite);

    // Un pedone può raggiungere la posizione target se le coordinate x sono le stesse
    // e la coordinata y del target è una o due caselle avanti (per i bianchi) o indietro (per i neri),
    // a seconda che il pedone sia o meno nella sua posizione iniziale
    // Oppure se la posizione target è in diagonale rispetto alla posizione del pedone (cattura)

    if (isWhite === 0 && targetY > pawnY) {
        if(!eat && pawnX === targetX){
            if(((targetY - 2 <= pawnY) && pawnY === 1) || (targetY - 1 <= pawnY)){
                return true;
            }
        }else if(eat && Math.abs(pawnX - targetX) === 1 && targetY - 1 === pawnY){
            return true;
        }
    }else if (isWhite === 1 && targetY < pawnY) {
        //console.log("in");
        if(!eat && pawnX === targetX){
            if(((targetY + 2 >= pawnY) && pawnY === 6) || (targetY + 1 >= pawnY)){
                return true;
            }
        }else if(eat && Math.abs(pawnX - targetX) === 1 && targetY + 1 === pawnY){
            return true;
        }
    }

    /*
    if (isWhite === 0) {
        if ((pawnX === targetX && (targetY === pawnY + 1 || (pawnY === 1 && targetY === pawnY + 2))) ||
            (Math.abs(pawnX - targetX) === 1 && targetY === pawnY + 1)) {
            return true;
        }
    } else {
        if ((pawnX === targetX && (targetY === pawnY - 1 || (pawnY === 6 && targetY === pawnY - 2))) ||
            (Math.abs(pawnX - targetX) === 1 && targetY === pawnY - 1)) {
            return true;
        }
    }
    */

    // Se nessuna delle condizioni è soddisfatta, lancia un errore
    //throw new Error('Il pedone non può raggiungere la posizione target alla prossima mossa');
    return false;
}

function canKingReach(kingPosition, targetPosition) {
    // Converti le posizioni in coordinate numeriche
    var kingX = kingPosition.charCodeAt(0) - 'a'.charCodeAt(0);
    var kingY = parseInt(kingPosition[1]) - 1;
    var targetX = targetPosition.charCodeAt(0) - 'a'.charCodeAt(0);
    var targetY = parseInt(targetPosition[1]) - 1;

    // Calcola la differenza tra le coordinate del re e quelle della posizione target
    var dx = Math.abs(kingX - targetX);
    var dy = Math.abs(kingY - targetY);

    // Un re può raggiungere la posizione target se la differenza tra le coordinate x e y è al massimo 1
    return dx <= 1 && dy <= 1;
}

function convertNotation(move,player){
    move = move.replace(/\[|\]/g, '').trim();
    console.log(move)
    var cleanCastling = move.replace(/[+#*!?]/g, '');
    if(cleanCastling === "O-O"){
        return [chessPieces.find(p => p.name === 'K' && p.color === player && p.inGame === true),'O-O-false'];
    }else if(cleanCastling === "O-O-O"){
        return [chessPieces.find(p => p.name === 'K' && p.color === player && p.inGame === true),'O-O-O'];
    }

    var promotion = null;
    var promoMatch = move.match(/=([QRBN])/);
    if (promoMatch) {
        promotion = promoMatch[1];
        move = move.replace(/=[QRBN]/, '');
    }

    var temp_move = move;
    var toCellId = null;
    var fromCellId = null;
    var eat = false;
    var piece = "";
    var chessPiece = null;

    while(temp_move.length > 0){
        if (!isNaN(temp_move[temp_move.length-1]) && ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].includes(temp_move[temp_move.length-2])){
            toCellId = temp_move.slice(-2);
            temp_move = temp_move.slice(0,-2);
            break;
        }
        temp_move = temp_move.slice(0,-1);
    }

    if (temp_move[temp_move.length-1] === 'x'){
        temp_move = temp_move.slice(0,-1);
        eat = true;
    }

    var startingpos = "";
    if (['N', 'B', 'R', 'Q', 'K'].includes(temp_move[0])) {
        piece = temp_move[0];
        startingpos = temp_move.slice(1);
    } else {
        piece = "P";
        startingpos = temp_move;
    }

    var matchingPieces = chessPieces.filter(function(p) {
        return p.name === piece && p.color === player && p.inGame === true && canPieceReach(p, toCellId);
    });

    if (matchingPieces.length === 0) {
        matchingPieces = chessPieces.filter(function(p) {
            return p.name === piece && p.color === player && p.inGame === true && canPieceReach(p, toCellId, true, false);
        });
    }

    if (matchingPieces.length > 1 && startingpos) {
        var filtered = matchingPieces.filter(function(p) {
            return p.position.includes(startingpos);
        });
        if (filtered.length > 0) {
            matchingPieces = filtered;
        }
    }

    if (matchingPieces.length >= 1) {
        chessPiece = matchingPieces[0];
        fromCellId = chessPiece.position;
    }

    if (fromCellId === null || toCellId === null || fromCellId === toCellId){
        throw new Error("parametri non validi");
    }

    return [chessPiece, fromCellId + '-' + toCellId + '-' + eat + (promotion ? '-' + promotion : '')];
}

function canPieceReach(piece, targetPosition, denySameColor = true, checkKingSafety = true) {
    if (!piece || !targetPosition || piece.position === targetPosition) {
        return false;
    }
    // Controlla se la posizione target è occupata da un pezzo dello stesso colore
    if(chessPieces.find(currPiece => currPiece.position == targetPosition && currPiece.inGame === true && (currPiece.color == piece.color && denySameColor))){
        return false;
    }

    // Chiama la funzione corrispondente al tipo di pezzo
    let canReach = false;
    switch (piece.name) {
        case 'N':
            canReach = canKnightReach(piece.position, targetPosition);
            break;
        case 'B':
            canReach = canBishopReach(piece.position, targetPosition);
            if (canReach)
                canReach = isPathClearBishop(piece, targetPosition);
            break;
        case 'R':
            canReach = canRookReach(piece.position, targetPosition);
            if (canReach)
                canReach = isPathClearRook(piece, targetPosition);
            break;
        case 'Q':
            canReach = canQueenReach(piece.position, targetPosition);
            if (canReach)
                canReach = isPathClearQueen(piece, targetPosition);
            break;
        case 'P':
            var hasEnemyAtTarget = Boolean(chessPieces.find(currPiece => currPiece.position == targetPosition && currPiece.inGame === true && currPiece.color !== piece.color));
            var enPassant = isEnPassant(piece, targetPosition);
            canReach = canPawnReach(piece.position, targetPosition, piece.color, hasEnemyAtTarget || enPassant);
            if (canReach)
                canReach = isPathClearPawn(piece, targetPosition);
            break;
        case 'K':
            if (canCastle(piece, targetPosition)) {
                return true;
            }
            canReach = canKingReach(piece.position, targetPosition);
            if (canReach)
                canReach = isPathClearKing(piece, targetPosition);
            break;
    }

    // Se il pezzo non può raggiungere la posizione target, restituisci false
    if (!canReach) {
        return false;
    }

    if (checkKingSafety && wouldLeaveKingInCheck(piece, targetPosition)) {
        return false;
    }

    // Restituisci true se il pezzo può raggiungere la posizione target
    return true;
}

function isPathClearBishop(piece, targetPosition) {
    const start = piece.position;
    const end = targetPosition;
    if (start === end) return false;

    // Converti le posizioni in coordinate numeriche
    const startX = start.charCodeAt(0) - 'a'.charCodeAt(0);
    const startY = parseInt(start[1]) - 1;
    const endX = end.charCodeAt(0) - 'a'.charCodeAt(0);
    const endY = parseInt(end[1]) - 1;

    // Calcola la direzione del movimento
    const dirX = Math.sign(endX - startX);
    const dirY = Math.sign(endY - startY);

    // Inizia dalla cella successiva alla posizione di partenza
    let x = startX + dirX;
    let y = startY + dirY;

    // Continua fino a raggiungere la posizione target
    while (x !== endX || y !== endY) {
        // Converti le coordinate numeriche in una posizione
        const position = String.fromCharCode('a'.charCodeAt(0) + x) + (y + 1).toString();

        // Controlla se la posizione è occupata da un pezzo
        if (chessPieces.find(currPiece => currPiece.position === position && currPiece.inGame === true)) {
            return false;
        }

        // Passa alla cella successiva
        x += dirX;
        y += dirY;
    }

    return true;
}

function isPathClearRook(piece, targetPosition) {
    const start = piece.position;
    const end = targetPosition;
    if (start === end) return false;

    // Converti le posizioni in coordinate numeriche
    const startX = start.charCodeAt(0) - 'a'.charCodeAt(0);
    const startY = parseInt(start[1]) - 1;
    const endX = end.charCodeAt(0) - 'a'.charCodeAt(0);
    const endY = parseInt(end[1]) - 1;

    // Calcola la direzione del movimento
    const dirX = Math.sign(endX - startX);
    const dirY = Math.sign(endY - startY);

    // Inizia dalla cella successiva alla posizione di partenza
    let x = startX + dirX;
    let y = startY + dirY;

    // Continua fino a raggiungere la posizione target
    while (x !== endX || y !== endY) {
        // Converti le coordinate numeriche in una posizione
        const position = String.fromCharCode('a'.charCodeAt(0) + x) + (y + 1).toString();

        // Controlla se la posizione è occupata da un pezzo
        if (chessPieces.find(currPiece => currPiece.position === position && currPiece.inGame === true)) {
            return false;
        }

        // Passa alla cella successiva
        x += dirX;
        y += dirY;
    }

    return true;
}

function isPathClearQueen(piece, targetPosition) {
    const start = piece.position;
    const end = targetPosition;

    // Converti le posizioni in coordinate numeriche
    const startX = start.charCodeAt(0) - 'a'.charCodeAt(0);
    const startY = parseInt(start[1]) - 1;
    const endX = end.charCodeAt(0) - 'a'.charCodeAt(0);
    const endY = parseInt(end[1]) - 1;

    // Calcola la direzione del movimento
    const dirX = Math.sign(endX - startX);
    const dirY = Math.sign(endY - startY);

    // Se la regina si muove in linea retta (orizzontalmente o verticalmente)
    if (startX === endX || startY === endY) {
        return isPathClearRook(piece, targetPosition);
    }
    // Se la regina si muove in diagonale
    else if (Math.abs(endX - startX) === Math.abs(endY - startY)) {
        return isPathClearBishop(piece, targetPosition);
    }
    // Se la regina non si muove né in linea retta né in diagonale, la mossa non è valida
    else {
        return false;
    }
}

function isPathClearPawn(piece, targetPosition) {
    const start = piece.position;
    const end = targetPosition;

    // Converti le posizioni in coordinate numeriche
    const startX = start.charCodeAt(0) - 'a'.charCodeAt(0);
    const startY = parseInt(start[1]) - 1;
    const endX = end.charCodeAt(0) - 'a'.charCodeAt(0);
    const endY = parseInt(end[1]) - 1;

    // Calcola la direzione del movimento
    const dirY = piece.color === 0 ? 1 : -1; // 'white' per bianco, 'black' per nero

    // Se il pedone si muove in avanti di una casella
    if (startX === endX && endY === startY + dirY) {
        // Controlla se la posizione target è occupata da un pezzo
        if (chessPieces.find(currPiece => currPiece.position === end && currPiece.inGame === true)) {
            return false;
        }
    }
    // Se il pedone si muove in avanti di due caselle (solo dalla posizione di partenza)
    else if (startX === endX && endY === startY + 2 * dirY && ((piece.color === 0 && startY === 1) || (piece.color === 1 && startY === 6))) {
        // Controlla se le posizioni target e intermedie sono occupate da un pezzo
        const intermediatePosition = String.fromCharCode('a'.charCodeAt(0) + startX) + (startY + dirY + 1).toString();
        if (chessPieces.find(currPiece => (currPiece.position === end || currPiece.position === intermediatePosition) && currPiece.inGame === true)) {
            return false;
        }
    }
    // Se il pedone sta catturando in diagonale
    else if (Math.abs(endX - startX) === 1 && endY === startY + dirY) {
        // Controlla se la posizione target è occupata da un pezzo dell'altro colore o è una presa en passant
        if (!chessPieces.find(currPiece => currPiece.position === end && currPiece.color !== piece.color && currPiece.inGame === true) && !isEnPassant(piece, end)) {
            return false;
        }
    }
    // Se il pedone non si muove in avanti di una o due caselle o non sta catturando in diagonale, la mossa non è valida
    else {
        return false;
    }

    return true;
}

function isPathClearKing(piece, targetPosition) {
    const start = piece.position;
    const end = targetPosition;

    // Converti le posizioni in coordinate numeriche
    const startX = start.charCodeAt(0) - 'a'.charCodeAt(0);
    const startY = parseInt(start[1]) - 1;
    const endX = end.charCodeAt(0) - 'a'.charCodeAt(0);
    const endY = parseInt(end[1]) - 1;

    // Controlla se il re si sta muovendo di una casella in qualsiasi direzione
    if (Math.abs(endX - startX) <= 1 && Math.abs(endY - startY) <= 1) {
        // Controlla se la posizione target è occupata da un pezzo dello stesso colore
        if (chessPieces.find(currPiece => currPiece.position === end && currPiece.color === piece.color && currPiece.inGame === true)) {
            return false;
        }
    }
    // Se il re non si muove di una casella in qualsiasi direzione, la mossa non è valida
    else {
        return false;
    }

    return true;
}

function movePiece(arg,needToMove = true, needToSave = true) {

    try{
        var chessPiece = arg[0];
        var movestring = arg[1].split("-");

        var fromCellId = movestring[0];
        var toCellId = movestring[1];
        var eat = movestring[2];
        var promotion = movestring[3] || null;

        if(fromCellId === 'O' && toCellId === 'O'){
            var rookFrom, rookTo, kingTo, kingFrom;
            kingFrom = chessPiece.position;
            if (eat === 'false'){
                if(chessPiece.color === 0)
                    rookFrom = 'h1', rookTo = 'f1', kingTo = 'g1';
                else if(chessPiece.color === 1)
                    rookFrom = 'h8', rookTo = 'f8', kingTo = 'g8';
            }else if(eat === 'O'){
                if(chessPiece.color === 0)
                    rookFrom = 'a1', rookTo = 'd1', kingTo = 'c1';
                else if(chessPiece.color === 1)
                    rookFrom = 'a8', rookTo = 'd8', kingTo = 'c8';
            }
                
            var rookPiece = chessPieces.find(piece => piece.name === 'R' && piece.position === rookFrom && piece.inGame === true);
            if(rookPiece){
                if(rec && needToSave){
                    recMoves.push(reverseConvertNotation(chessPiece, kingTo, false));
                    console.log("rec",recMoves);
                }
                chessPiece.position = kingTo;
                rookPiece.position = rookTo;
                if(needToSave){
                    chessboardHistory.push(kingFrom + '-' + kingTo + '-0-castle-' + rookFrom + '-' + rookTo);
                }
                if(needToMove){
                    document.getElementById(kingTo).appendChild(document.getElementById(chessPiece.id));
                    document.getElementById(rookTo).appendChild(document.getElementById(rookPiece.id));
                }
            }else{
                return false;
            }
            
            return true;
        }
        
        let fromCell = document.getElementById(fromCellId);
        let toCell = document.getElementById(toCellId);
        let piece;
        var targetPiece = null;
        var epCapturedCell = null;

        if(rec && needToSave){
            recMoves.push(reverseConvertNotation(chessPiece,toCellId,eat === 'true',promotion));
            console.log("rec",recMoves);
        }

        if(eat === 'true'){
            targetPiece = chessPieces.find(piece => piece.position === toCellId && piece.inGame === true);
            if(!targetPiece && chessPiece.name === 'P'){
                epCapturedCell = toCellId[0] + fromCellId[1];
                targetPiece = chessPieces.find(piece => piece.position === epCapturedCell && piece.inGame === true && piece.color !== chessPiece.color);
            }
            if(targetPiece){
                targetPiece.inGame = false;
                if(needToMove){
                    var captureCell = epCapturedCell ? document.getElementById(epCapturedCell) : toCell;
                    var capturedEl = captureCell.querySelector('.chess-piece');
                    if (capturedEl) {
                        captureCell.removeChild(capturedEl);
                    }
                }
            }
        }

        // Seleziona il pezzo nella cella di partenza
        if(needToMove){
            piece = fromCell.querySelector('.chess-piece');
            if (!piece) {
                console.error('Non c\'è un pezzo nella cella di partenza:', fromCellId);
                return;
            }
        }
        
        chessPiece.position = toCellId;

        if(promotion){
            chessPiece.name = promotion;
            if(needToMove && piece){
                var promoClass = 'chess-piece ';
                switch(promotion){
                    case "R": promoClass += 'rook'; break;
                    case "N": promoClass += 'knight'; break;
                    case "B": promoClass += 'bishop'; break;
                    case "Q": promoClass += 'queen'; break;
                }
                promoClass += '-' + (chessPiece.color === 0 ? 'white' : 'black');
                piece.className = promoClass;
            }
        }

        if(needToSave){
            var lastMove = fromCellId + '-' + toCellId + '-';
            if(eat === 'true' && targetPiece)
                lastMove += targetPiece.id.toString();
            else
                lastMove += "0";
            if(epCapturedCell)
                lastMove += '-ep-' + epCapturedCell;
            else if(promotion)
                lastMove += '-promo';
            chessboardHistory.push(lastMove);
        }

        // Sposta il pezzo alla cella di arrivo
        if(needToMove)
            toCell.appendChild(piece);

        return true;
    }catch(e){
        console.error(e)
        return false;
    }
}

/*
document.getElementById('move').addEventListener('click', function() {
    move = prompt('Inserisci la mossa (ad esempio, "e2-e4"):');
    //movePiece(move);
    //move = "Rb1+";
    movePiece(convertNotation(move,pathNameStack.length % 2));
});
*/

function showChessboard(color) {
    var table = document.createElement('table');
    table.id = 'chessBoard';
    var fragment = document.createDocumentFragment();
    var tr, td,position,div,piece,className,ball,textDiv,corners;

    var piecesMap = {};
    chessPieces.forEach(function(piece) {
        if (piece.inGame === true) {
            piecesMap[piece.position] = piece;
    }
    });

    //console.error("color", color);
    var start_col = color === Black ? 1 : 8;
    var end_col = color === Black ? 9 : 0;
    var step = color === Black ? 1 : -1;

    var start_row = color === Black ? 8 : 1;
    var end_row = color === Black ? 0 : 9;


    for (var i = start_col; i !== end_col; i += step) {
        tr = document.createElement('tr');
        for (var j = start_row; j !== end_row; j -= step) {
            td = document.createElement('td');
            position = String.fromCharCode(96 + j) + i;
            td.id = position;
            className = '';

            ball = document.createElement('div');
            ball.className ='incell ball';
            ball.style.visibility = 'hidden';
            td.appendChild(ball);

            corners = document.createElement('div');
            corners.className = 'incell corners';
            corners.style.visibility = 'hidden';
            td.appendChild(corners);

/*
            if (i === end_col-step) {
                className += 'letter ';
                textDiv = document.createElement('div');
                textDiv.textContent = String.fromCharCode(96 + j);
                td.appendChild(textDiv);
                if (j === end_row+step){
                    var div = document.createElement('div');
                    div.setAttribute('class', 'number-one');
                    div.textContent = '1';
                    td.appendChild(div);
                }
            } else if (j === end_row+step) {
                className += 'number ';
                textDiv = document.createElement('div');
                textDiv.textContent = i;
                td.appendChild(textDiv);
            }
            */
            className += (i + j) % 2 === 1 ? 'white' : 'black';
            td.className = className;
            //console.log("position", position);
            if (piecesMap[position]) {
                //console.log("piecesMap[position]", piecesMap[position]);
                piece = piecesMap[position];
                
                div = document.createElement('div');
                //div.className = 'chess-piece ' + (piece.type === 'R' ? 'rook' : 'knight') + '-' + (piece.color === 0 ? 'white' : 'black');
                className = 'chess-piece ';
                switch(piece.name){
                    case "R":
                        className += 'rook';
                        break;
                    case "N":
                        className += 'knight';
                        break;
                    case "B":
                        className += 'bishop';
                        break;
                    case "Q":
                        className += 'queen';
                        break;
                    case "K":
                        className += 'king';
                        //console.error("king", position);
                        break;
                    case "P":
                        className += 'pawn';
                        break;
                }
                className += '-' + (piece.color === 0 ? 'white' : 'black');
                //console.log("className", className);
                div.className = className;
                div.setAttribute('draggable', true);
                div.id = piece.id;
                td.appendChild(div);
            }
            tr.appendChild(td);
        }
        table.appendChild(tr);
    }
    fragment.appendChild(table);
    //table.appendChild(fragment);

    var oldChessboard = document.getElementById('chessBoard');
    oldChessboard.parentNode.replaceChild(fragment, oldChessboard);
    //document.body.appendChild(table);
}

async function updateGist(gistId, token, filename, content) {
    const url = `https://api.github.com/gists/${gistId}`;
    const data = {
        files: {
            [filename]: {
                content: content
            }
        }
    };

    const response = await fetch(url, {
        method: 'PATCH',
        headers: {
            'Authorization': `token ${token}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    const jsonData = await response.json();
    return jsonData;
}

async function getGist(gistId) {
    const url = `https://api.github.com/gists/${gistId}`;

    const response = await fetch(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    const jsonData = await response.json();
    return jsonData;
}

async function getGistContent(gistId, filename) {
    const gist = await getGist(gistId);
    return gist.files[filename].content;
}

/*
async function aa(){
    var githubData = await getGistContent('','dbchess.txt');
    console.log(githubData)

    await updateGist('','','dbchess.txt','eoo');

    githubData = await getGistContent('','dbchess.txt');
    console.log(githubData)
}
aa()
*/

document.addEventListener('DOMContentLoaded', startingFunction);


//cosa da modificare
//invece di usare il tag a href nel displayPath usare un bottone per non dover aggiornare la pagina


