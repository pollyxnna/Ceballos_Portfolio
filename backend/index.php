
<?php

header("Content-Type: application/json");

$projects = [
    [
        "id" => 1,
        "name" => "Automated Oral Reading Fluency Evaluator",
        "role" => "Thesis Developer",
        "description" => "A system designed to evaluate oral reading fluency using speech recognition technology.",
        "technology" => ["PHP", "React", "JavaScript"]
    ],
    [
        "id" => 2,
        "name" => "StaTT",
        "role" => "Project Manager",
        "description" => "A data analysis project focused on organizing and analyzing datasets.",
        "technology" => ["React", "JavaScript", "CSS"]
    ],
    [
        "id" => 3,
        "name" => "ReadFil",
        "role" => "QA and Researcher",
        "description" => "A project involving quality assurance, testing, documentation, and surveys.",
        "technology" => ["Software Testing", "Documentation"]
    ]
];

echo json_encode([
    "success" => true,
    "message" => "Portfolio API is working!",
    "projects" => $projects
]);

?>
